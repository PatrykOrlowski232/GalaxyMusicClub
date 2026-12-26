import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { isDbUnavailable, jsonError, jsonOk } from "@/lib/api";
import { rateLimit } from "@/lib/rate-limit";
import { isStripeConfigured } from "@/lib/stripe";
import { createBarCheckout } from "@/server/bar-orders";

const schema = z.object({
  items: z
    .array(
      z.object({
        id: z.string().min(1),
        quantity: z.number().int().min(1).max(20),
      }),
    )
    .min(1)
    .max(20),
  destinationKind: z.enum(["lobby", "reservation"]),
  destinationId: z.number().int().positive(),
  tableLabel: z.string().max(40).optional().nullable(),
});

export async function POST(request: Request) {
  try {
    const user = await getSessionUser();
    if (!user) return jsonError("Zaloguj się, aby zamówić do stolika.", 401);

    const limited = rateLimit(`bar-checkout:${user.id}`, { limit: 10, windowMs: 60_000 });
    if (!limited.ok) return jsonError("Zbyt wiele prób. Spróbuj za chwilę.", 429);

    if (!isStripeConfigured()) {
      return jsonError("Płatności online są teraz niedostępne.", 503);
    }

    const body = schema.parse(await request.json());
    const result = await createBarCheckout({
      userId: user.id,
      userEmail: user.email,
      items: body.items,
      destinationKind: body.destinationKind,
      destinationId: body.destinationId,
      tableLabel: body.tableLabel,
    });
    return jsonOk(result);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return jsonError(error.issues[0]?.message ?? "Nieprawidłowe dane.");
    }
    if (isDbUnavailable(error)) return jsonError("Baza niedostępna.", 503);
    const msg = error instanceof Error ? error.message : "Nie udało się rozpocząć płatności.";
    if (msg.includes("STRIPE_SECRET_KEY")) return jsonError(msg, 503);
    console.error(error);
    return jsonError(msg, 400);
  }
}
