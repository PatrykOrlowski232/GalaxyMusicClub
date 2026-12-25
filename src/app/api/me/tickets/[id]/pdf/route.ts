import { getSessionUser } from "@/lib/auth";
import { isDbUnavailable, jsonError } from "@/lib/api";
import {
  assertTicketAccessible,
  getTicketForOwner,
  renderTicketPdf,
} from "@/server/ticket-pdf";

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
    assertTicketAccessible(ticket);

    const pdf = await renderTicketPdf(ticket);
    const safeName = ticket.number.replace(/[^a-zA-Z0-9-_]/g, "_");

    return new Response(new Uint8Array(pdf), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="galaxy-bilet-${safeName}.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes("anulowany")) {
      return jsonError(error.message, 400);
    }
    if (isDbUnavailable(error)) return jsonError("Baza niedostępna.", 503);
    console.error(error);
    return jsonError("Nie udało się wygenerować PDF.", 500);
  }
}
