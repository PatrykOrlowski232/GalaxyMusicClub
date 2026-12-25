import { z } from "zod";
import { requireStaff } from "@/lib/staff";
import { isDbUnavailable, jsonError, jsonOk } from "@/lib/api";
import { writeAudit } from "@/server/admin";
import {
  adminGiftGroupTickets,
  pickRandomUserId,
} from "@/server/admin-gift-tickets";

const schema = z.object({
  eventId: z.number().int().positive(),
  ticketLevelId: z.number().int().positive(),
  ownerId: z.number().int().positive().optional(),
  randomOwner: z.boolean().optional(),
  quantity: z.number().int().min(1).max(20).optional(),
});

export async function POST(request: Request) {
  try {
    const { user, error } = await requireStaff();
    if (error || !user) return error;

    const body = schema.parse(await request.json());
    let ownerId = body.ownerId;
    if (body.randomOwner || !ownerId) {
      const randomId = await pickRandomUserId();
      if (!randomId) return jsonError("Brak użytkowników w bazie.", 400);
      ownerId = randomId;
    }

    const result = await adminGiftGroupTickets({
      eventId: body.eventId,
      ticketLevelId: body.ticketLevelId,
      ownerId,
      quantity: body.quantity ?? 6,
    });

    await writeAudit({
      userId: user.id,
      action: "CREATE",
      entityType: "tickets",
      entityId: result.tickets[0]?.id ?? null,
      newValue: {
        giftGroup: true,
        quantity: result.quantity,
        eventId: result.eventId,
        ownerId: result.ownerId,
        numbers: result.tickets.map((t) => t.number),
      },
    });

    return jsonOk(result, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return jsonError(err.issues[0]?.message ?? "Dane.");
    }
    if (err instanceof Error) return jsonError(err.message, 400);
    if (isDbUnavailable(err)) return jsonError("Baza niedostępna.", 503);
    console.error(err);
    return jsonError("Nie nadano biletów.", 500);
  }
}
