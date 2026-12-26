import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { isDbUnavailable, jsonError, jsonOk } from "@/lib/api";
import { cancelUnpaidBarOrder, listUserBarOrders } from "@/server/bar-orders";

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) return jsonError("Wymagane logowanie.", 401);
    return jsonOk({ orders: await listUserBarOrders(user.id) });
  } catch (error) {
    if (isDbUnavailable(error)) return jsonError("Baza niedostępna.", 503);
    console.error(error);
    return jsonError("Nie udało się pobrać zamówień baru.", 500);
  }
}

const cancelSchema = z.object({
  orderId: z.number().int().positive(),
});

export async function DELETE(request: Request) {
  try {
    const user = await getSessionUser();
    if (!user) return jsonError("Wymagane logowanie.", 401);
    const body = cancelSchema.parse(await request.json());
    await cancelUnpaidBarOrder(body.orderId, user.id);
    return jsonOk({ ok: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return jsonError(error.issues[0]?.message ?? "Nieprawidłowe dane.");
    }
    if (isDbUnavailable(error)) return jsonError("Baza niedostępna.", 503);
    const msg = error instanceof Error ? error.message : "Nie udało się anulować zamówienia.";
    return jsonError(msg, 400);
  }
}
