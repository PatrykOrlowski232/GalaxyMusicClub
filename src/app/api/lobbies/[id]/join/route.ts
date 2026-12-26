import { getSessionUser } from "@/lib/auth";
import { isDbUnavailable, jsonError, jsonOk } from "@/lib/api";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { isStripeConfigured } from "@/lib/stripe";
import {
  cancelUnpaidLobbyJoin,
  createLobbyCheckout,
  joinWaitlist,
  leaveLobby,
  requestLobbyJoin,
} from "@/server/lobbies";

type Props = { params: Promise<{ id: string }> };

function parseId(raw: string) {
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) return null;
  return id;
}

export async function POST(request: Request, { params }: Props) {
  try {
    const user = await getSessionUser();
    if (!user) return jsonError("Zaloguj się, aby dołączyć do lobby.", 401);

    const ip = clientIp(request);
    const limited = rateLimit(`lobby-join:${user.id}:${ip}`, {
      limit: 20,
      windowMs: 15 * 60_000,
    });
    if (!limited.ok) {
      return jsonError(`Zbyt wiele prób. Spróbuj za ${limited.retryAfterSec} s.`, 429);
    }

    const { id: raw } = await params;
    const lobbyId = parseId(raw);
    if (!lobbyId) return jsonError("Nieprawidłowe lobby.", 400);

    let fromApp = false;
    let promoCode: string | null = null;
    let invite: string | null = null;
    let action = "pay";
    try {
      const body = (await request.json()) as {
        fromApp?: boolean;
        promoCode?: string;
        invite?: string;
        action?: string;
      };
      fromApp = Boolean(body?.fromApp);
      promoCode = body?.promoCode ?? null;
      invite = body?.invite ?? null;
      action = body?.action ?? "pay";
    } catch {
      fromApp = false;
    }

    if (action === "waitlist") {
      return jsonOk(await joinWaitlist(lobbyId, user.id));
    }
    if (action === "request") {
      return jsonOk(await requestLobbyJoin(lobbyId, user.id));
    }

    if (!isStripeConfigured()) {
      return jsonError("Płatności online są teraz niedostępne.", 503);
    }

    const result = await createLobbyCheckout({
      lobbyId,
      userId: user.id,
      userEmail: user.email,
      fromApp,
      promoCode,
      invite,
    });
    return jsonOk(result, { status: 201 });
  } catch (error) {
    if (isDbUnavailable(error)) return jsonError("Baza danych niedostępna.", 503);
    const msg = error instanceof Error ? error.message : "Nie udało się rozpocząć płatności.";
    const status = msg.includes("pełne") || msg.includes("Już jesteś") ? 409 : 400;
    if (msg.includes("dostępne")) return jsonError(msg, 404);
    if (msg.includes("STRIPE_SECRET_KEY")) return jsonError(msg, 503);
    console.error(error);
    return jsonError(msg, status);
  }
}

export async function DELETE(request: Request, { params }: Props) {
  try {
    const user = await getSessionUser();
    if (!user) return jsonError("Zaloguj się.", 401);

    const { id: raw } = await params;
    const lobbyId = parseId(raw);
    if (!lobbyId) return jsonError("Nieprawidłowe lobby.", 400);

    const url = new URL(request.url);
    if (url.searchParams.get("pending") === "1") {
      await cancelUnpaidLobbyJoin(lobbyId, user.id);
      return jsonOk({ ok: true });
    }

    const result = await leaveLobby(lobbyId, user.id);
    return jsonOk(result);
  } catch (error) {
    if (isDbUnavailable(error)) return jsonError("Baza danych niedostępna.", 503);
    const msg = error instanceof Error ? error.message : "Nie udało się opuścić lobby.";
    console.error(error);
    return jsonError(msg, 400);
  }
}
