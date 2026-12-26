import { and, asc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  lobbies,
  lobbyMembers,
  lobbyPromoCodes,
  transactionStates,
  transactionTypes,
  transactions,
  users,
} from "@/db/schema";
import { mockLobbies, type LobbyCard } from "@/data/lobbies";
import { allowMockFallback } from "@/lib/events";
import {
  applyLobbyDiscount,
  canRefundLobbyLeave,
  lobbyPricePerPerson,
  makeLobbyCode,
  normalizeLobbyCategory,
  resolveLobbyStatus,
  type LobbyCategory,
} from "@/lib/lobbies";
import {
  defaultMinCapacity,
  isCapacityAllowed,
} from "@/lib/lobby-product";
import { nowWallClock, toEventIso, toMysqlDateTime } from "@/lib/datetime";
import { getAppUrl, getStripe } from "@/lib/stripe";
import { isStripeSessionPaid } from "@/lib/stripe-session";
import { assertLobbyUser } from "@/server/lobby-access";
import { notifyLobbyMembers, notifyUser } from "@/server/lobby-notify";

const CHECKOUT_TTL_SEC = 30 * 60;

export type LobbyListFilters = {
  category?: LobbyCategory | "all";
  userId?: number | null;
  date?: string | null;
  language?: string | null;
  age?: number | null;
  invite?: string | null;
};

function lobbyCopy(title: string, description: string | null, criteria: string | null) {
  return {
    description: description?.trim() || `${title} — grupa Galaxy Lobby.`,
    criteria: criteria?.trim() || "18+. Udział w koszcie butelki przy dołączeniu.",
  };
}

function toCard(
  row: {
    id: number;
    title: string;
    description: string | null;
    criteria: string | null;
    category: string;
    startsAt: Date | string;
    drinkName: string;
    drinkPrice: string;
    capacity: number;
    minCapacity: number;
    status: string;
    ageMin: number | null;
    ageMax: number | null;
    language: string | null;
    musicPrefs: string | null;
    budget: string | null;
    tags: string | null;
    visibility: string;
    joinMode: string;
    inviteCode: string | null;
    tableLabel: string | null;
    cancelledAt: Date | string | null;
    confirmedAt: Date | string | null;
    freeEntry: boolean;
    occupied: number;
    held: number;
    joined: boolean;
    waitlisted: boolean;
  },
): LobbyCard | null {
  const category = normalizeLobbyCategory(row.category);
  if (!category) return null;
  const startsAt = toEventIso(row.startsAt);
  if (!startsAt) return null;
  const drinkPrice = Number(row.drinkPrice);
  const occupied = Number(row.occupied) || 0;
  const held = Number(row.held) || 0;
  const copy = lobbyCopy(row.title, row.description, row.criteria);
  const minCapacity = Number(row.minCapacity) || defaultMinCapacity(category);
  const status = resolveLobbyStatus({
    stored: row.status,
    cancelledAt: row.cancelledAt,
    confirmedAt: row.confirmedAt,
    startsAt,
    occupied: Math.max(occupied, held),
    minCapacity,
    capacity: row.capacity,
    now: nowWallClock(),
  });
  return {
    id: row.id,
    title: row.title,
    description: copy.description,
    criteria: copy.criteria,
    category,
    startsAt,
    drinkName: row.drinkName,
    drinkPrice,
    capacity: row.capacity,
    minCapacity,
    occupied,
    freeEntry: Boolean(row.freeEntry),
    pricePerPerson: lobbyPricePerPerson(drinkPrice, row.capacity),
    joined: row.joined,
    waitlisted: row.waitlisted,
    full: held >= row.capacity,
    status,
    ageMin: row.ageMin,
    ageMax: row.ageMax,
    language: row.language,
    musicPrefs: row.musicPrefs,
    budget: row.budget,
    tags: row.tags,
    visibility: row.visibility === "private" ? "private" : "public",
    joinMode: row.joinMode === "approval" ? "approval" : "auto",
    inviteCode: row.inviteCode,
    tableLabel: row.tableLabel,
    freeSeats: Math.max(0, row.capacity - held),
  };
}

const occupiedSql = sql<number>`COALESCE(SUM(CASE WHEN ${lobbyMembers.status} = 'joined' THEN 1 ELSE 0 END), 0)`;
const heldSql = sql<number>`COALESCE(SUM(CASE WHEN ${lobbyMembers.status} IN ('joined', 'pending') THEN 1 ELSE 0 END), 0)`;

const lobbySelect = {
  id: lobbies.id,
  title: lobbies.title,
  description: lobbies.description,
  criteria: lobbies.criteria,
  category: lobbies.category,
  startsAt: lobbies.startsAt,
  drinkName: lobbies.drinkName,
  drinkPrice: lobbies.drinkPrice,
  capacity: lobbies.capacity,
  minCapacity: lobbies.minCapacity,
  status: lobbies.status,
  ageMin: lobbies.ageMin,
  ageMax: lobbies.ageMax,
  language: lobbies.language,
  musicPrefs: lobbies.musicPrefs,
  budget: lobbies.budget,
  tags: lobbies.tags,
  visibility: lobbies.visibility,
  joinMode: lobbies.joinMode,
  inviteCode: lobbies.inviteCode,
  tableLabel: lobbies.tableLabel,
  cancelledAt: lobbies.cancelledAt,
  confirmedAt: lobbies.confirmedAt,
  freeEntry: lobbies.freeEntry,
  occupied: occupiedSql,
  held: heldSql,
};

function joinedSql(userId: number | null) {
  return userId
    ? sql<number>`MAX(CASE WHEN ${lobbyMembers.userId} = ${userId} AND ${lobbyMembers.status} = 'joined' THEN 1 ELSE 0 END)`
    : sql<number>`0`;
}

function waitlistedSql(userId: number | null) {
  return userId
    ? sql<number>`MAX(CASE WHEN ${lobbyMembers.userId} = ${userId} AND ${lobbyMembers.status} = 'waitlist' THEN 1 ELSE 0 END)`
    : sql<number>`0`;
}

export async function listPublishedLobbies(opts?: LobbyListFilters): Promise<LobbyCard[]> {
  const now = toMysqlDateTime(nowWallClock().toISOString());
  const category = opts?.category && opts.category !== "all" ? opts.category : null;
  const userId = opts?.userId ?? null;

  try {
    const filters = [
      eq(lobbies.isPublished, true),
      sql`${lobbies.startsAt} >= ${now}`,
      sql`${lobbies.cancelledAt} IS NULL`,
    ];
    if (opts?.invite) {
      filters.push(eq(lobbies.inviteCode, opts.invite.toUpperCase()));
    } else {
      filters.push(eq(lobbies.visibility, "public"));
    }
    if (category) filters.push(eq(lobbies.category, category));
    if (opts?.date) {
      filters.push(sql`DATE(${lobbies.startsAt}) = ${opts.date}`);
    }
    if (opts?.language) {
      filters.push(eq(lobbies.language, opts.language));
    }
    if (opts?.age) {
      filters.push(
        sql`(${lobbies.ageMin} IS NULL OR ${lobbies.ageMin} <= ${opts.age})`,
      );
      filters.push(
        sql`(${lobbies.ageMax} IS NULL OR ${lobbies.ageMax} >= ${opts.age})`,
      );
    }

    const rows = await db
      .select({
        ...lobbySelect,
        joined: joinedSql(userId),
        waitlisted: waitlistedSql(userId),
      })
      .from(lobbies)
      .leftJoin(lobbyMembers, eq(lobbyMembers.lobbyId, lobbies.id))
      .where(and(...filters))
      .groupBy(lobbies.id)
      .orderBy(asc(lobbies.startsAt), asc(lobbies.id));

    return rows
      .map((row) =>
        toCard({
          ...row,
          occupied: Number(row.occupied) || 0,
          held: Number(row.held) || 0,
          joined: Boolean(Number(row.joined)),
          waitlisted: Boolean(Number(row.waitlisted)),
        }),
      )
      .filter((row): row is LobbyCard => row != null);
  } catch (error) {
    if (!allowMockFallback) throw error;
    return mockLobbies.filter((lobby) => (category ? lobby.category === category : true));
  }
}

export async function getPublishedLobby(
  lobbyId: number,
  userId?: number | null,
  invite?: string | null,
): Promise<LobbyCard | null> {
  const now = toMysqlDateTime(nowWallClock().toISOString());
  try {
    const [row] = await db
      .select({
        ...lobbySelect,
        joined: joinedSql(userId ?? null),
        waitlisted: waitlistedSql(userId ?? null),
        isPublished: lobbies.isPublished,
      })
      .from(lobbies)
      .leftJoin(lobbyMembers, eq(lobbyMembers.lobbyId, lobbies.id))
      .where(and(eq(lobbies.id, lobbyId), sql`${lobbies.startsAt} >= ${now}`))
      .groupBy(lobbies.id)
      .limit(1);

    if (!row || !row.isPublished) return null;
    const card = toCard({
      ...row,
      occupied: Number(row.occupied) || 0,
      held: Number(row.held) || 0,
      joined: Boolean(Number(row.joined)),
      waitlisted: Boolean(Number(row.waitlisted)),
    });
    if (!card) return null;
    if (card.visibility === "private" && !card.joined) {
      if (!invite || invite.toUpperCase() !== (card.inviteCode ?? "")) return null;
    }
    return card;
  } catch (error) {
    if (!allowMockFallback) throw error;
    return mockLobbies.find((lobby) => lobby.id === lobbyId) ?? null;
  }
}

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

async function resolvePromo(code?: string | null) {
  if (!code?.trim()) return { code: null as string | null, percentOff: 0 };
  const [row] = await db
    .select()
    .from(lobbyPromoCodes)
    .where(eq(lobbyPromoCodes.code, code.trim().toUpperCase()))
    .limit(1);
  if (!row || !row.active) throw new Error("Ten kod rabatowy jest nieaktywny.");
  return { code: row.code, percentOff: row.percentOff };
}

async function refreshLobbyStatus(lobbyId: number) {
  const [lobby] = await db.select().from(lobbies).where(eq(lobbies.id, lobbyId)).limit(1);
  if (!lobby) return;
  const startsAt = toEventIso(lobby.startsAt);
  if (!startsAt) return;
  const members = await db
    .select()
    .from(lobbyMembers)
    .where(eq(lobbyMembers.lobbyId, lobbyId));
  const occupied = members.filter((m) => m.status === "joined").length;
  const status = resolveLobbyStatus({
    stored: lobby.status,
    cancelledAt: lobby.cancelledAt,
    confirmedAt: lobby.confirmedAt,
    startsAt,
    occupied,
    minCapacity: lobby.minCapacity,
    capacity: lobby.capacity,
    now: nowWallClock(),
  });
  await db.update(lobbies).set({ status }).where(eq(lobbies.id, lobbyId));
  if (status === "READY" && lobby.status !== "READY" && lobby.status !== "CONFIRMED") {
    await notifyLobbyMembers(lobbyId, {
      kind: "ready",
      title: "Grupa skompletowana",
      body: `${lobby.title} osiągnęło minimalną liczbę osób.`,
    });
  }
}

export async function createLobbyCheckout(input: {
  lobbyId: number;
  userId: number;
  userEmail: string;
  fromApp?: boolean;
  promoCode?: string | null;
  invite?: string | null;
}) {
  await assertLobbyUser(input.userId);
  const promo = await resolvePromo(input.promoCode);

  const hold = await db.transaction(async (tx) => {
    const [lobby] = await tx
      .select()
      .from(lobbies)
      .where(eq(lobbies.id, input.lobbyId))
      .for("update")
      .limit(1);

    if (!lobby || !lobby.isPublished || lobby.cancelledAt) {
      throw new Error("To lobby nie jest dostępne.");
    }
    if (
      lobby.visibility === "private" &&
      (!input.invite || input.invite.toUpperCase() !== (lobby.inviteCode ?? ""))
    ) {
      throw new Error("To lobby jest prywatne. Użyj linku zaproszenia.");
    }

    const startsIso = toEventIso(lobby.startsAt);
    if (startsIso && new Date(startsIso).getTime() < nowWallClock().getTime()) {
      throw new Error("To lobby już się rozpoczęło.");
    }

    const members = await tx
      .select()
      .from(lobbyMembers)
      .where(eq(lobbyMembers.lobbyId, input.lobbyId));

    const mine = members.find((m) => m.userId === input.userId);
    if (mine?.status === "joined") {
      throw new Error("Już jesteś w tym lobby.");
    }
    if (lobby.joinMode === "approval" && mine?.status !== "approved") {
      throw new Error("To lobby wymaga akceptacji organizatora.");
    }

    const held = members.filter(
      (m) =>
        (m.status === "joined" || m.status === "pending") && m.userId !== input.userId,
    ).length;
    if (held >= lobby.capacity) {
      throw new Error("To lobby jest już pełne.");
    }

    const base = lobbyPricePerPerson(Number(lobby.drinkPrice), lobby.capacity);
    const amount = applyLobbyDiscount(base, promo.percentOff);
    if (!(amount > 0) && promo.percentOff < 100) {
      throw new Error("To lobby nie ma ustawionej opłaty.");
    }

    if (mine) {
      await tx
        .update(lobbyMembers)
        .set({
          status: "pending",
          amount: amount.toFixed(2),
          stripeSessionId: null,
          paidAt: null,
          joinedAt: new Date(),
        })
        .where(eq(lobbyMembers.id, mine.id));
    } else {
      await tx.insert(lobbyMembers).values({
        lobbyId: input.lobbyId,
        userId: input.userId,
        status: "pending",
        amount: amount.toFixed(2),
      });
    }

    return {
      title: lobby.title,
      amount,
      drinkName: lobby.drinkName,
    };
  });

  try {
    const stripe = getStripe();
    const from = input.fromApp ? "app" : "site";
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: input.userEmail,
      expires_at: Math.floor(Date.now() / 1000) + CHECKOUT_TTL_SEC,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "pln",
            unit_amount: Math.round(hold.amount * 100),
            product_data: {
              name: `Galaxy Lobby · ${hold.title}`,
              description: `Udział w koszcie butelki (${hold.drinkName})`,
            },
          },
        },
      ],
      success_url: `${getAppUrl()}/checkout/success?session_id={CHECKOUT_SESSION_ID}&type=lobby&lobby_id=${input.lobbyId}&from=${from}`,
      cancel_url: `${getAppUrl()}/checkout/cancel?type=lobby&lobby_id=${input.lobbyId}&from=${from}`,
      metadata: {
        kind: "lobby_join",
        lobbyId: String(input.lobbyId),
        userId: String(input.userId),
        promoCode: promo.code ?? "",
      },
    });

    await db
      .update(lobbyMembers)
      .set({ stripeSessionId: session.id })
      .where(
        and(
          eq(lobbyMembers.lobbyId, input.lobbyId),
          eq(lobbyMembers.userId, input.userId),
          eq(lobbyMembers.status, "pending"),
        ),
      );

    if (!session.url) throw new Error("Stripe nie zwrócił URL sesji.");

    return {
      mode: "stripe" as const,
      url: session.url,
      lobbyId: input.lobbyId,
      total: hold.amount,
      sessionId: session.id,
    };
  } catch (error) {
    await db
      .update(lobbyMembers)
      .set({ status: "cancelled", stripeSessionId: null })
      .where(
        and(
          eq(lobbyMembers.lobbyId, input.lobbyId),
          eq(lobbyMembers.userId, input.userId),
          eq(lobbyMembers.status, "pending"),
        ),
      );
    throw error;
  }
}

export async function fulfillLobbyJoin(session: {
  id: string;
  payment_status?: string | null;
  payment_intent?: string | { id: string } | null;
  metadata?: Record<string, string> | null;
  amount_total?: number | null;
}) {
  if (!isStripeSessionPaid(session.payment_status)) {
    return { ok: false as const, reason: "not_paid" };
  }

  const lobbyId = Number(session.metadata?.lobbyId);
  const userId = Number(session.metadata?.userId);
  if (!lobbyId || !userId) throw new Error("Brak metadanych płatności lobby.");

  const completedTx = await stateId("Completed");
  const lobbyJoinType = await typeId("LobbyJoin");
  const paymentIntent =
    typeof session.payment_intent === "string"
      ? session.payment_intent
      : session.payment_intent?.id ?? null;

  const result = await db.transaction(async (tx) => {
    const [member] = await tx
      .select()
      .from(lobbyMembers)
      .where(and(eq(lobbyMembers.lobbyId, lobbyId), eq(lobbyMembers.userId, userId)))
      .for("update")
      .limit(1);

    if (!member) throw new Error("Rezerwacja miejsca w lobby nie istnieje.");
    if (member.stripeSessionId && member.stripeSessionId !== session.id) {
      throw new Error("Sesja Stripe nie pasuje do lobby.");
    }
    if (member.status === "joined") {
      return { ok: true as const, already: true, lobbyId };
    }

    const paidValue =
      session.amount_total != null
        ? (session.amount_total / 100).toFixed(2)
        : (member.amount ?? "0.00");

    await tx
      .update(lobbyMembers)
      .set({
        status: "joined",
        stripeSessionId: session.id,
        stripePaymentIntent: paymentIntent,
        paidAt: new Date(),
        amount: paidValue,
        ticketCode: member.ticketCode ?? makeLobbyCode("GL"),
        joinedAt: new Date(),
      })
      .where(eq(lobbyMembers.id, member.id));

    await tx.insert(transactions).values({
      userId,
      value: paidValue,
      dateOf: new Date(),
      transactionTypeId: lobbyJoinType,
      stateId: completedTx,
    });

    return { ok: true as const, already: false, lobbyId };
  });

  if (!result.already) {
    const [lobby] = await db.select().from(lobbies).where(eq(lobbies.id, lobbyId)).limit(1);
    await notifyLobbyMembers(lobbyId, {
      kind: "member_joined",
      title: "Nowa osoba w lobby",
      body: `Ktoś dołączył do ${lobby?.title ?? "lobby"}.`,
      exceptUserId: userId,
    });
    await notifyUser({
      userId,
      lobbyId,
      kind: "joined",
      title: "Jesteś w lobby",
      body: `Miejsce w ${lobby?.title ?? "lobby"} jest potwierdzone.`,
    });
    await refreshLobbyStatus(lobbyId);
  }

  return result;
}

export async function expireLobbyJoin(session: {
  id: string;
  metadata?: Record<string, string> | null;
}) {
  const lobbyId = Number(session.metadata?.lobbyId);
  const userId = Number(session.metadata?.userId);
  if (!lobbyId || !userId) return;
  await db
    .update(lobbyMembers)
    .set({ status: "cancelled" })
    .where(
      and(
        eq(lobbyMembers.lobbyId, lobbyId),
        eq(lobbyMembers.userId, userId),
        eq(lobbyMembers.status, "pending"),
        eq(lobbyMembers.stripeSessionId, session.id),
      ),
    );
}

export async function cancelUnpaidLobbyJoin(lobbyId: number, userId: number) {
  await db
    .update(lobbyMembers)
    .set({ status: "cancelled" })
    .where(
      and(
        eq(lobbyMembers.lobbyId, lobbyId),
        eq(lobbyMembers.userId, userId),
        eq(lobbyMembers.status, "pending"),
      ),
    );
}

async function refundMemberPayment(member: {
  id: number;
  userId: number;
  amount: string | null;
  stripePaymentIntent: string | null;
  stripeSessionId: string | null;
}) {
  let paymentIntent = member.stripePaymentIntent;
  if (!paymentIntent && member.stripeSessionId) {
    const session = await getStripe().checkout.sessions.retrieve(member.stripeSessionId);
    paymentIntent =
      typeof session.payment_intent === "string"
        ? session.payment_intent
        : session.payment_intent?.id ?? null;
  }
  if (!paymentIntent) return false;
  await getStripe().refunds.create({ payment_intent: paymentIntent });
  const refundType = await typeId("LobbyRefund");
  const completedTx = await stateId("Completed");
  await db.insert(transactions).values({
    userId: member.userId,
    value: member.amount ?? "0.00",
    dateOf: new Date(),
    transactionTypeId: refundType,
    stateId: completedTx,
  });
  await db
    .update(lobbyMembers)
    .set({ refundedAt: new Date() })
    .where(eq(lobbyMembers.id, member.id));
  return true;
}

export async function leaveLobby(lobbyId: number, userId: number) {
  const outcome = await db.transaction(async (tx) => {
    const [lobby] = await tx
      .select()
      .from(lobbies)
      .where(eq(lobbies.id, lobbyId))
      .for("update")
      .limit(1);

    if (!lobby) throw new Error("To lobby nie istnieje.");

    const startsIso = toEventIso(lobby.startsAt);
    if (startsIso && new Date(startsIso).getTime() < nowWallClock().getTime()) {
      throw new Error("Nie można opuścić lobby po starcie.");
    }

    const [member] = await tx
      .select()
      .from(lobbyMembers)
      .where(
        and(
          eq(lobbyMembers.lobbyId, lobbyId),
          eq(lobbyMembers.userId, userId),
          eq(lobbyMembers.status, "joined"),
        ),
      )
      .limit(1);

    if (!member) throw new Error("Nie jesteś w tym lobby.");

    await tx
      .update(lobbyMembers)
      .set({ status: "cancelled" })
      .where(eq(lobbyMembers.id, member.id));

    return {
      member,
      startsAt: startsIso,
      title: lobby.title,
    };
  });

  const refund = outcome.startsAt ? canRefundLobbyLeave(outcome.startsAt, nowWallClock()) : false;
  if (refund) {
    await refundMemberPayment(outcome.member);
  }
  await notifyUser({
    userId,
    lobbyId,
    kind: refund ? "refund" : "left",
    title: refund ? "Zwrot za lobby" : "Opuszczono lobby",
    body: refund
      ? `Zwróciliśmy opłatę za ${outcome.title}.`
      : `Opuściłeś ${outcome.title}. Zwrot przysługuje do 24 h przed startem.`,
  });
  await refreshLobbyStatus(lobbyId);
  return { ok: true, refunded: refund };
}

export async function joinWaitlist(lobbyId: number, userId: number) {
  await assertLobbyUser(userId);
  const lobby = await getPublishedLobby(lobbyId, userId);
  if (!lobby) throw new Error("To lobby nie jest dostępne.");
  if (!lobby.full) throw new Error("W tym lobby są jeszcze wolne miejsca.");

  const [mine] = await db
    .select()
    .from(lobbyMembers)
    .where(and(eq(lobbyMembers.lobbyId, lobbyId), eq(lobbyMembers.userId, userId)))
    .limit(1);

  if (mine?.status === "joined") throw new Error("Już jesteś w tym lobby.");
  if (mine) {
    await db
      .update(lobbyMembers)
      .set({ status: "waitlist" })
      .where(eq(lobbyMembers.id, mine.id));
  } else {
    await db.insert(lobbyMembers).values({
      lobbyId,
      userId,
      status: "waitlist",
    });
  }
  await notifyUser({
    userId,
    lobbyId,
    kind: "waitlist",
    title: "Lista rezerwowa",
    body: `Jesteś na liście rezerwowej: ${lobby.title}.`,
  });
  return { ok: true };
}

export async function requestLobbyJoin(lobbyId: number, userId: number) {
  await assertLobbyUser(userId);
  const lobby = await getPublishedLobby(lobbyId, userId);
  if (!lobby) throw new Error("To lobby nie jest dostępne.");
  if (lobby.joinMode !== "approval") {
    throw new Error("To lobby nie wymaga akceptacji.");
  }
  const [mine] = await db
    .select()
    .from(lobbyMembers)
    .where(and(eq(lobbyMembers.lobbyId, lobbyId), eq(lobbyMembers.userId, userId)))
    .limit(1);
  if (mine?.status === "joined") throw new Error("Już jesteś w tym lobby.");
  if (mine) {
    await db.update(lobbyMembers).set({ status: "requested" }).where(eq(lobbyMembers.id, mine.id));
  } else {
    await db.insert(lobbyMembers).values({ lobbyId, userId, status: "requested" });
  }
  if (lobby.inviteCode) {
    const [created] = await db
      .select({ createdBy: lobbies.createdBy })
      .from(lobbies)
      .where(eq(lobbies.id, lobbyId))
      .limit(1);
    if (created?.createdBy) {
      await notifyUser({
        userId: created.createdBy,
        lobbyId,
        kind: "join_request",
        title: "Prośba o dołączenie",
        body: `Ktoś chce dołączyć do ${lobby.title}.`,
      });
    }
  }
  return { ok: true };
}

export async function approveLobbyJoin(lobbyId: number, actorId: number, targetUserId: number) {
  const [lobby] = await db.select().from(lobbies).where(eq(lobbies.id, lobbyId)).limit(1);
  if (!lobby) throw new Error("To lobby nie istnieje.");
  if (lobby.createdBy !== actorId && lobby.hostUserId !== actorId) {
    throw new Error("Tylko organizator może akceptować zgłoszenia.");
  }
  await db
    .update(lobbyMembers)
    .set({ status: "approved" })
    .where(
      and(
        eq(lobbyMembers.lobbyId, lobbyId),
        eq(lobbyMembers.userId, targetUserId),
        eq(lobbyMembers.status, "requested"),
      ),
    );
  await notifyUser({
    userId: targetUserId,
    lobbyId,
    kind: "approved",
    title: "Możesz dołączyć",
    body: `Zaakceptowano Cię w ${lobby.title}. Dokończ płatność.`,
  });
  return { ok: true };
}

export async function createUserLobby(
  userId: number,
  data: {
    title: string;
    description?: string;
    criteria?: string;
    category: LobbyCategory;
    startsAt: string;
    drinkName: string;
    drinkPrice: number;
    capacity: number;
    minCapacity?: number;
    ageMin?: number | null;
    ageMax?: number | null;
    language?: string | null;
    musicPrefs?: string | null;
    budget?: string | null;
    tags?: string | null;
    visibility?: "public" | "private";
    joinMode?: "auto" | "approval";
  },
) {
  await assertLobbyUser(userId);
  if (!isCapacityAllowed(data.category, data.capacity)) {
    throw new Error("Liczba miejsc nie pasuje do rodzaju lobby.");
  }
  const minCapacity = data.minCapacity ?? defaultMinCapacity(data.category);
  if (minCapacity > data.capacity) {
    throw new Error("Minimum nie może być większe niż liczba miejsc.");
  }
  const copy = lobbyCopy(data.title, data.description ?? null, data.criteria ?? null);
  const result = await db.insert(lobbies).values({
    title: data.title,
    description: copy.description,
    criteria: copy.criteria,
    category: data.category,
    startsAt: sql`${toMysqlDateTime(data.startsAt)}`,
    drinkName: data.drinkName,
    drinkPrice: data.drinkPrice.toFixed(2),
    capacity: data.capacity,
    minCapacity,
    status: "OPEN",
    ageMin: data.ageMin ?? null,
    ageMax: data.ageMax ?? null,
    language: data.language ?? null,
    musicPrefs: data.musicPrefs ?? null,
    budget: data.budget ?? null,
    tags: data.tags ?? null,
    visibility: data.visibility ?? "public",
    joinMode: data.joinMode ?? "auto",
    inviteCode: makeLobbyCode("INV"),
    createdBy: userId,
    freeEntry: true,
    isPublished: true,
  });
  return Number(result[0].insertId);
}

export async function updateUserLobby(
  lobbyId: number,
  userId: number,
  data: Partial<{
    title: string;
    description: string;
    startsAt: string;
    isPublished: boolean;
  }>,
) {
  const [lobby] = await db.select().from(lobbies).where(eq(lobbies.id, lobbyId)).limit(1);
  if (!lobby) throw new Error("To lobby nie istnieje.");
  if (lobby.createdBy !== userId) throw new Error("Możesz edytować tylko własne lobby.");
  const patch: Record<string, unknown> = {};
  if (data.title) patch.title = data.title;
  if (data.description) patch.description = data.description;
  if (data.startsAt) patch.startsAt = sql`${toMysqlDateTime(data.startsAt)}`;
  if (data.isPublished != null) patch.isPublished = data.isPublished;
  if (Object.keys(patch).length) {
    await db.update(lobbies).set(patch).where(eq(lobbies.id, lobbyId));
  }
  await notifyLobbyMembers(lobbyId, {
    kind: "updated",
    title: "Zmiana w lobby",
    body: `Zaktualizowano ${lobby.title}.`,
    exceptUserId: userId,
  });
}

export async function cancelLobbyMeeting(lobbyId: number, actorId: number, asStaff = false) {
  const [lobby] = await db.select().from(lobbies).where(eq(lobbies.id, lobbyId)).limit(1);
  if (!lobby) throw new Error("To lobby nie istnieje.");
  if (!asStaff && lobby.createdBy !== actorId) {
    throw new Error("Możesz anulować tylko własne lobby.");
  }
  await db
    .update(lobbies)
    .set({ status: "CANCELLED", cancelledAt: new Date(), isPublished: false })
    .where(eq(lobbies.id, lobbyId));

  const members = await db
    .select()
    .from(lobbyMembers)
    .where(and(eq(lobbyMembers.lobbyId, lobbyId), eq(lobbyMembers.status, "joined")));

  for (const member of members) {
    try {
      await refundMemberPayment(member);
    } catch (error) {
      console.error(error);
    }
    await db
      .update(lobbyMembers)
      .set({ status: "cancelled" })
      .where(eq(lobbyMembers.id, member.id));
    await notifyUser({
      userId: member.userId,
      lobbyId,
      kind: "cancelled",
      title: "Lobby anulowane",
      body: `${lobby.title} zostało anulowane. Opłata wraca na konto.`,
    });
  }
  return { ok: true };
}

export async function quickJoinLobby(userId: number, filters?: LobbyListFilters) {
  const list = await listPublishedLobbies({ ...filters, userId });
  const match = list.find((lobby) => !lobby.full && !lobby.joined && lobby.joinMode === "auto");
  if (!match) throw new Error("Brak wolnego lobby do szybkiego dołączenia.");
  return match;
}

export async function listUserLobbies(userId: number) {
  const rows = await db
    .select({
      id: lobbies.id,
      title: lobbies.title,
      category: lobbies.category,
      startsAt: lobbies.startsAt,
      drinkName: lobbies.drinkName,
      drinkPrice: lobbies.drinkPrice,
      capacity: lobbies.capacity,
      status: lobbyMembers.status,
      ticketCode: lobbyMembers.ticketCode,
      amount: lobbyMembers.amount,
    })
    .from(lobbyMembers)
    .innerJoin(lobbies, eq(lobbyMembers.lobbyId, lobbies.id))
    .where(and(eq(lobbyMembers.userId, userId), eq(lobbyMembers.status, "joined")))
    .orderBy(asc(lobbies.startsAt));

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    category: normalizeLobbyCategory(row.category) ?? row.category,
    startsAt: toEventIso(row.startsAt),
    drinkName: row.drinkName,
    drinkPrice: Number(row.drinkPrice),
    capacity: row.capacity,
    pricePerPerson: lobbyPricePerPerson(Number(row.drinkPrice), row.capacity),
    ticketCode: row.ticketCode,
    amount: row.amount ? Number(row.amount) : null,
  }));
}

export async function listUserLobbyPayments(userId: number) {
  const rows = await db
    .select({
      lobbyId: lobbies.id,
      title: lobbies.title,
      amount: lobbyMembers.amount,
      status: lobbyMembers.status,
      paidAt: lobbyMembers.paidAt,
      refundedAt: lobbyMembers.refundedAt,
      ticketCode: lobbyMembers.ticketCode,
    })
    .from(lobbyMembers)
    .innerJoin(lobbies, eq(lobbyMembers.lobbyId, lobbies.id))
    .where(eq(lobbyMembers.userId, userId))
    .orderBy(asc(lobbies.startsAt));
  return rows.map((row) => ({
    ...row,
    amount: row.amount ? Number(row.amount) : null,
  }));
}

export async function adminListLobbies() {
  const rows = await db
    .select({
      ...lobbySelect,
      isPublished: lobbies.isPublished,
      hostUserId: lobbies.hostUserId,
      createdBy: lobbies.createdBy,
    })
    .from(lobbies)
    .leftJoin(lobbyMembers, eq(lobbyMembers.lobbyId, lobbies.id))
    .groupBy(lobbies.id)
    .orderBy(asc(lobbies.startsAt), asc(lobbies.id));

  return rows.map((row) => {
    const card = toCard({
      ...row,
      occupied: Number(row.occupied) || 0,
      held: Number(row.held) || 0,
      joined: false,
      waitlisted: false,
    });
    return {
      ...row,
      startsAt: toEventIso(row.startsAt),
      drinkPrice: Number(row.drinkPrice),
      occupied: Number(row.occupied) || 0,
      freeEntry: Boolean(row.freeEntry),
      isPublished: Boolean(row.isPublished),
      pricePerPerson: lobbyPricePerPerson(Number(row.drinkPrice), row.capacity),
      status: card?.status ?? row.status,
      category: normalizeLobbyCategory(row.category) ?? row.category,
    };
  });
}

export async function adminListLobbyMembers(lobbyId: number) {
  return db
    .select({
      id: lobbyMembers.id,
      userId: lobbyMembers.userId,
      email: users.email,
      displayName: users.displayName,
      status: lobbyMembers.status,
      amount: lobbyMembers.amount,
      ticketCode: lobbyMembers.ticketCode,
      paidAt: lobbyMembers.paidAt,
      refundedAt: lobbyMembers.refundedAt,
    })
    .from(lobbyMembers)
    .innerJoin(users, eq(lobbyMembers.userId, users.id))
    .where(eq(lobbyMembers.lobbyId, lobbyId));
}

export async function adminCreateLobby(data: {
  title: string;
  description?: string;
  criteria?: string;
  category: LobbyCategory;
  startsAt: string;
  drinkName: string;
  drinkPrice: number;
  capacity: number;
  minCapacity?: number;
  freeEntry?: boolean;
  isPublished?: boolean;
  ageMin?: number | null;
  ageMax?: number | null;
  language?: string | null;
  musicPrefs?: string | null;
  budget?: string | null;
  tags?: string | null;
  visibility?: "public" | "private";
  joinMode?: "auto" | "approval";
  tableLabel?: string | null;
  hostUserId?: number | null;
}) {
  const category = normalizeLobbyCategory(data.category);
  if (!category) throw new Error("Nieprawidłowy rodzaj lobby.");
  if (!isCapacityAllowed(category, data.capacity)) {
    throw new Error("Liczba miejsc nie pasuje do rodzaju lobby.");
  }
  const copy = lobbyCopy(data.title, data.description ?? null, data.criteria ?? null);
  const result = await db.insert(lobbies).values({
    title: data.title,
    description: copy.description,
    criteria: copy.criteria,
    category,
    startsAt: sql`${toMysqlDateTime(data.startsAt)}`,
    drinkName: data.drinkName,
    drinkPrice: data.drinkPrice.toFixed(2),
    capacity: data.capacity,
    minCapacity: data.minCapacity ?? defaultMinCapacity(category),
    status: "OPEN",
    ageMin: data.ageMin ?? null,
    ageMax: data.ageMax ?? null,
    language: data.language ?? null,
    musicPrefs: data.musicPrefs ?? null,
    budget: data.budget ?? null,
    tags: data.tags ?? null,
    visibility: data.visibility ?? "public",
    joinMode: data.joinMode ?? "auto",
    inviteCode: makeLobbyCode("INV"),
    tableLabel: data.tableLabel ?? null,
    hostUserId: data.hostUserId ?? null,
    freeEntry: data.freeEntry ?? true,
    isPublished: data.isPublished ?? true,
  });
  return Number(result[0].insertId);
}

export async function adminUpdateLobby(
  id: number,
  data: {
    title?: string;
    description?: string;
    criteria?: string;
    category?: LobbyCategory;
    startsAt?: string;
    drinkName?: string;
    drinkPrice?: number;
    capacity?: number;
    minCapacity?: number;
    freeEntry?: boolean;
    isPublished?: boolean;
    tableLabel?: string | null;
    hostUserId?: number | null;
    status?: string;
  },
) {
  const patch: Record<string, unknown> = {};
  if (data.title != null) patch.title = data.title;
  if (data.description != null) patch.description = data.description;
  if (data.criteria != null) patch.criteria = data.criteria;
  if (data.category != null) {
    const category = normalizeLobbyCategory(data.category);
    if (!category) throw new Error("Nieprawidłowy rodzaj lobby.");
    patch.category = category;
  }
  if (data.startsAt != null) {
    patch.startsAt = sql`${toMysqlDateTime(data.startsAt)}`;
  }
  if (data.drinkName != null) patch.drinkName = data.drinkName;
  if (data.drinkPrice != null) patch.drinkPrice = data.drinkPrice.toFixed(2);
  if (data.capacity != null) patch.capacity = data.capacity;
  if (data.minCapacity != null) patch.minCapacity = data.minCapacity;
  if (data.freeEntry != null) patch.freeEntry = data.freeEntry;
  if (data.isPublished != null) patch.isPublished = data.isPublished;
  if (data.tableLabel !== undefined) patch.tableLabel = data.tableLabel;
  if (data.hostUserId !== undefined) patch.hostUserId = data.hostUserId;
  if (data.status === "CONFIRMED") {
    patch.status = "CONFIRMED";
    patch.confirmedAt = new Date();
  }
  if (!Object.keys(patch).length) return;
  await db.update(lobbies).set(patch).where(eq(lobbies.id, id));
  if (data.status === "CONFIRMED") {
    await notifyLobbyMembers(id, {
      kind: "confirmed",
      title: "Spotkanie potwierdzone",
      body: "Klub potwierdził Galaxy Lobby.",
    });
  }
}

export async function adminDeleteLobby(id: number) {
  await cancelLobbyMeeting(id, 0, true);
}
