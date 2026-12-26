import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import {
  barOrderItems,
  barOrders,
  events,
  lobbies,
  lobbyMembers,
  loungeReservations,
  lounges,
  reservationStatuses,
  transactionStates,
  transactionTypes,
  transactions,
  users,
} from "@/db/schema";
import {
  applyBarDiscount,
  isBarDestinationActive,
  normalizeTableLabel,
  priceBarCart,
  type BarCartLine,
} from "@/lib/bar-order";
import { nowWallClock, toEventIso } from "@/lib/datetime";
import { getAppUrl, getStripe } from "@/lib/stripe";
import { isStripeSessionPaid } from "@/lib/stripe-session";

const CHECKOUT_TTL_SEC = 30 * 60;

export type BarDestination = {
  kind: "lobby" | "reservation";
  id: number;
  label: string;
  tableLabel: string | null;
  startsAt: string | null;
};

async function typeId(name: string) {
  const [row] = await db
    .select()
    .from(transactionTypes)
    .where(eq(transactionTypes.name, name))
    .limit(1);
  if (!row) throw new Error(`Brak transaction_type: ${name}`);
  return row.id;
}

async function stateId(name: string) {
  const [row] = await db
    .select()
    .from(transactionStates)
    .where(eq(transactionStates.name, name))
    .limit(1);
  if (!row) throw new Error(`Brak transaction_state: ${name}`);
  return row.id;
}

export async function listBarDestinations(userId: number): Promise<BarDestination[]> {
  const now = nowWallClock();
  const lobbyRows = await db
    .select({
      id: lobbies.id,
      title: lobbies.title,
      startsAt: lobbies.startsAt,
      published: lobbies.isPublished,
    })
    .from(lobbyMembers)
    .innerJoin(lobbies, eq(lobbyMembers.lobbyId, lobbies.id))
    .where(and(eq(lobbyMembers.userId, userId), eq(lobbyMembers.status, "joined")));

  const reservationRows = await db
    .select({
      id: loungeReservations.id,
      loungeName: lounges.name,
      startsAt: events.startsAt,
      status: reservationStatuses.name,
      depositPaidAt: loungeReservations.depositPaidAt,
    })
    .from(loungeReservations)
    .innerJoin(lounges, eq(loungeReservations.loungeId, lounges.id))
    .innerJoin(events, eq(loungeReservations.eventId, events.id))
    .innerJoin(reservationStatuses, eq(loungeReservations.statusId, reservationStatuses.id))
    .where(eq(loungeReservations.userId, userId));

  const destinations: BarDestination[] = [];

  for (const row of lobbyRows) {
    if (!row.published || !isBarDestinationActive(row.startsAt, now)) continue;
    destinations.push({
      kind: "lobby",
      id: row.id,
      label: row.title,
      tableLabel: null,
      startsAt: toEventIso(row.startsAt),
    });
  }

  for (const row of reservationRows) {
    const confirmed = row.status === "Confirmed" || Boolean(row.depositPaidAt);
    if (!confirmed || !isBarDestinationActive(row.startsAt, now)) continue;
    destinations.push({
      kind: "reservation",
      id: row.id,
      label: row.loungeName,
      tableLabel: row.loungeName,
      startsAt: toEventIso(row.startsAt),
    });
  }

  return destinations;
}

export async function getBarOrderContext(userId: number) {
  const [user] = await db
    .select({ isNewsletterMember: users.isNewsletterMember })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  return {
    destinations: await listBarDestinations(userId),
    newsletter: Boolean(user?.isNewsletterMember),
  };
}

async function resolveDestination(
  userId: number,
  input: {
    kind: "lobby" | "reservation";
    id: number;
    tableLabel?: string | null;
  },
) {
  const destinations = await listBarDestinations(userId);
  const match = destinations.find((item) => item.kind === input.kind && item.id === input.id);
  if (!match) {
    throw new Error("Zamówienie do stolika wymaga aktywnego lobby albo rezerwacji.");
  }

  if (match.kind === "reservation") {
    return {
      kind: match.kind,
      lobbyId: null as number | null,
      reservationId: match.id,
      tableLabel: match.tableLabel ?? match.label,
      destinationLabel: match.label,
    };
  }

  return {
    kind: match.kind,
    lobbyId: match.id,
    reservationId: null as number | null,
    tableLabel: normalizeTableLabel(input.tableLabel ?? ""),
    destinationLabel: match.label,
  };
}

export async function createBarCheckout(input: {
  userId: number;
  userEmail: string;
  items: BarCartLine[];
  destinationKind: "lobby" | "reservation";
  destinationId: number;
  tableLabel?: string | null;
}) {
  const priced = priceBarCart(input.items);
  const [user] = await db
    .select({ isNewsletterMember: users.isNewsletterMember })
    .from(users)
    .where(eq(users.id, input.userId))
    .limit(1);
  const money = applyBarDiscount(priced.subtotal, Boolean(user?.isNewsletterMember));
  if (!(money.total > 0)) throw new Error("Kwota zamówienia musi być większa od zera.");

  const destination = await resolveDestination(input.userId, {
    kind: input.destinationKind,
    id: input.destinationId,
    tableLabel: input.tableLabel,
  });

  getStripe();

  const orderResult = await db.insert(barOrders).values({
    userId: input.userId,
    destinationKind: destination.kind,
    lobbyId: destination.lobbyId,
    reservationId: destination.reservationId,
    tableLabel: destination.tableLabel,
    destinationLabel: destination.destinationLabel,
    subtotal: priced.subtotal.toFixed(2),
    discount: money.discount.toFixed(2),
    total: money.total.toFixed(2),
    status: "AwaitingPayment",
  });
  const orderId = Number(orderResult[0].insertId);

  await db.insert(barOrderItems).values(
    priced.items.map((item) => ({
      barOrderId: orderId,
      itemId: item.id,
      name: item.name,
      quantity: item.quantity,
      unitPrice: item.unitPrice.toFixed(2),
      totalPrice: item.totalPrice.toFixed(2),
    })),
  );

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: input.userEmail,
      expires_at: Math.floor(Date.now() / 1000) + CHECKOUT_TTL_SEC,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "pln",
            unit_amount: Math.round(money.total * 100),
            product_data: {
              name: `Galaxy Bar · stolik ${destination.tableLabel}`,
              description: priced.items
                .map((item) => `${item.quantity}× ${item.name}`)
                .join(", ")
                .slice(0, 400),
            },
          },
        },
      ],
      success_url: `${getAppUrl()}/checkout/success?session_id={CHECKOUT_SESSION_ID}&order_id=${orderId}&type=bar`,
      cancel_url: `${getAppUrl()}/checkout/cancel?order_id=${orderId}&type=bar`,
      metadata: {
        kind: "bar_order",
        orderId: String(orderId),
        userId: String(input.userId),
        tableLabel: destination.tableLabel,
      },
    });

    await db
      .update(barOrders)
      .set({ stripeSessionId: session.id })
      .where(eq(barOrders.id, orderId));

    if (!session.url) throw new Error("Stripe nie zwrócił URL sesji.");

    return {
      mode: "stripe" as const,
      url: session.url,
      orderId,
      total: money.total,
      sessionId: session.id,
    };
  } catch (error) {
    await db
      .update(barOrders)
      .set({ status: "Cancelled" })
      .where(eq(barOrders.id, orderId));
    throw error;
  }
}

export async function fulfillBarOrder(session: {
  id: string;
  payment_status?: string | null;
  metadata?: Record<string, string> | null;
  amount_total?: number | null;
}) {
  if (!isStripeSessionPaid(session.payment_status)) {
    return { ok: false as const, reason: "not_paid" };
  }

  const orderId = Number(session.metadata?.orderId);
  if (!orderId) throw new Error("Brak metadanych zamówienia baru.");

  const completedTx = await stateId("Completed");
  const barSaleType = await typeId("BarSale");

  return db.transaction(async (tx) => {
    const [order] = await tx
      .select()
      .from(barOrders)
      .where(eq(barOrders.id, orderId))
      .for("update")
      .limit(1);
    if (!order) throw new Error("Zamówienie baru nie istnieje.");
    if (order.stripeSessionId && order.stripeSessionId !== session.id) {
      throw new Error("Sesja Stripe nie pasuje do zamówienia baru.");
    }
    if (order.status === "Paid") {
      return { ok: true as const, already: true, orderId };
    }

    const paidValue =
      session.amount_total != null
        ? (session.amount_total / 100).toFixed(2)
        : order.total;

    await tx
      .update(barOrders)
      .set({
        status: "Paid",
        paidAt: new Date(),
        stripeSessionId: session.id,
        total: paidValue,
      })
      .where(eq(barOrders.id, orderId));

    await tx.insert(transactions).values({
      userId: order.userId,
      value: paidValue,
      dateOf: new Date(),
      transactionTypeId: barSaleType,
      stateId: completedTx,
    });

    return { ok: true as const, already: false, orderId };
  });
}

export async function expireBarOrder(session: {
  id: string;
  metadata?: Record<string, string> | null;
}) {
  const orderId = Number(session.metadata?.orderId);
  if (!orderId) return;
  await db
    .update(barOrders)
    .set({ status: "Cancelled" })
    .where(
      and(
        eq(barOrders.id, orderId),
        eq(barOrders.status, "AwaitingPayment"),
        eq(barOrders.stripeSessionId, session.id),
      ),
    );
}

export async function cancelUnpaidBarOrder(orderId: number, userId: number) {
  const [order] = await db
    .select()
    .from(barOrders)
    .where(eq(barOrders.id, orderId))
    .limit(1);
  if (!order || order.userId !== userId) {
    throw new Error("Zamówienie nie istnieje.");
  }
  if (order.status === "Paid") {
    throw new Error("Zamówienie jest już opłacone.");
  }
  await db
    .update(barOrders)
    .set({ status: "Cancelled" })
    .where(and(eq(barOrders.id, orderId), eq(barOrders.status, "AwaitingPayment")));
}

export async function listUserBarOrders(userId: number) {
  const rows = await db
    .select()
    .from(barOrders)
    .where(eq(barOrders.userId, userId))
    .orderBy(desc(barOrders.createdAt))
    .limit(20);

  const result = [];
  for (const row of rows) {
    const items = await db
      .select()
      .from(barOrderItems)
      .where(eq(barOrderItems.barOrderId, row.id));
    result.push({
      id: row.id,
      tableLabel: row.tableLabel,
      destinationLabel: row.destinationLabel,
      destinationKind: row.destinationKind,
      total: Number(row.total),
      status: row.status,
      createdAt: row.createdAt,
      paidAt: row.paidAt,
      items: items.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        totalPrice: Number(item.totalPrice),
      })),
    });
  }
  return result;
}

export async function adminListBarOrders() {
  const rows = await db
    .select({
      id: barOrders.id,
      userEmail: users.email,
      tableLabel: barOrders.tableLabel,
      destinationLabel: barOrders.destinationLabel,
      destinationKind: barOrders.destinationKind,
      total: barOrders.total,
      status: barOrders.status,
      createdAt: barOrders.createdAt,
      paidAt: barOrders.paidAt,
    })
    .from(barOrders)
    .innerJoin(users, eq(barOrders.userId, users.id))
    .orderBy(desc(barOrders.createdAt))
    .limit(200);

  const result = [];
  for (const row of rows) {
    const items = await db
      .select()
      .from(barOrderItems)
      .where(eq(barOrderItems.barOrderId, row.id));
    result.push({
      ...row,
      total: Number(row.total),
      items: items.map((item) => `${item.quantity}× ${item.name}`).join(", "),
    });
  }
  return result;
}
