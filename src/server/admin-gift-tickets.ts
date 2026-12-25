import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { eventTicketLevels, events, tickets, users } from "@/db/schema";
import { generateTicketNumber } from "@/server/ticket-pdf";

export async function adminGiftGroupTickets(input: {
  eventId: number;
  ticketLevelId: number;
  ownerId: number;
  quantity?: number;
}) {
  const quantity = input.quantity ?? 6;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
    throw new Error("Ilość musi być od 1 do 20.");
  }

  const [event] = await db
    .select({ id: events.id })
    .from(events)
    .where(eq(events.id, input.eventId))
    .limit(1);
  if (!event) throw new Error("Event nie istnieje.");

  const [level] = await db
    .select({ id: eventTicketLevels.id, eventId: eventTicketLevels.eventId })
    .from(eventTicketLevels)
    .where(
      and(
        eq(eventTicketLevels.id, input.ticketLevelId),
        eq(eventTicketLevels.eventId, input.eventId),
      ),
    )
    .limit(1);
  if (!level) throw new Error("Oferta biletu nie pasuje do eventu.");

  const [owner] = await db
    .select({ id: users.id, email: users.email })
    .from(users)
    .where(eq(users.id, input.ownerId))
    .limit(1);
  if (!owner) throw new Error("Użytkownik nie istnieje.");

  const created: Array<{ id: number; number: string }> = [];

  for (let i = 0; i < quantity; i++) {
    let number = generateTicketNumber(input.eventId);
    // unikaj kolizji unikalnego numeru
    for (let attempt = 0; attempt < 5; attempt++) {
      const [exists] = await db
        .select({ id: tickets.id })
        .from(tickets)
        .where(eq(tickets.number, number))
        .limit(1);
      if (!exists) break;
      number = generateTicketNumber(input.eventId);
    }

    const result = await db.insert(tickets).values({
      eventId: input.eventId,
      ticketLevelId: input.ticketLevelId,
      ownerId: input.ownerId,
      number,
      price: "0.00",
      promotorId: null,
    });
    created.push({ id: Number(result[0].insertId), number });
  }

  return {
    ownerId: owner.id,
    ownerEmail: owner.email,
    eventId: input.eventId,
    quantity: created.length,
    tickets: created,
  };
}

/** Losowy użytkownik z bazy (do szybkiego nadania pakietu). */
export async function pickRandomUserId(): Promise<number | null> {
  const [row] = await db
    .select({ id: users.id })
    .from(users)
    .orderBy(sql`RAND()`)
    .limit(1);
  return row?.id ?? null;
}
