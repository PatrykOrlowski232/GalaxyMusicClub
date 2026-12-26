import { getSessionUser } from "@/lib/auth";
import { isDbUnavailable, jsonError, jsonOk } from "@/lib/api";
import { listLobbyMessages, postLobbyMessage } from "@/server/lobby-social";

type Props = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Props) {
  try {
    const user = await getSessionUser();
    if (!user) return jsonError("Zaloguj się.", 401);
    const lobbyId = Number((await params).id);
    const messages = await listLobbyMessages(lobbyId, user.id);
    return jsonOk({ messages });
  } catch (error) {
    if (isDbUnavailable(error)) return jsonError("Baza danych niedostępna.", 503);
    const msg = error instanceof Error ? error.message : "Nie pobrano czatu.";
    return jsonError(msg, 400);
  }
}

export async function POST(request: Request, { params }: Props) {
  try {
    const user = await getSessionUser();
    if (!user) return jsonError("Zaloguj się.", 401);
    const lobbyId = Number((await params).id);
    const body = (await request.json()) as { body?: string };
    await postLobbyMessage(lobbyId, user.id, body.body ?? "");
    const messages = await listLobbyMessages(lobbyId, user.id);
    return jsonOk({ messages });
  } catch (error) {
    if (isDbUnavailable(error)) return jsonError("Baza danych niedostępna.", 503);
    const msg = error instanceof Error ? error.message : "Nie wysłano wiadomości.";
    return jsonError(msg, 400);
  }
}
