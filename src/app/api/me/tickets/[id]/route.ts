import { getSessionUser } from "@/lib/auth";
import { isDbUnavailable, jsonError, jsonOk } from "@/lib/api";
import { getTicketForOwner } from "@/server/ticket-pdf";

type Props = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Props) {
  try {
    const user = await getSessionUser();
    if (!user) return jsonError("Wymagane logowanie.", 401);

    const id = Number((await params).id);
    if (!Number.isFinite(id) || id <= 0) {
      return jsonError("Nieprawidłowe ID biletu.", 400);
    }

    const ticket = await getTicketForOwner(id, user.id);
    if (!ticket) return jsonError("Nie znaleziono biletu.", 404);

    return jsonOk({ ticket });
  } catch (error) {
    if (isDbUnavailable(error)) return jsonError("Baza niedostępna.", 503);
    console.error(error);
    return jsonError("Nie udało się pobrać biletu.", 500);
  }
}
