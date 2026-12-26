import { getSessionUser } from "@/lib/auth";
import { isDbUnavailable, jsonError, jsonOk } from "@/lib/api";
import { isLobbyCategory, normalizeLobbyCategory } from "@/lib/lobbies";
import { quickJoinLobby } from "@/server/lobbies";

export async function POST(request: Request) {
  try {
    const user = await getSessionUser();
    if (!user) return jsonError("Zaloguj się, aby użyć Quick Join.", 401);
    const body = (await request.json().catch(() => ({}))) as {
      category?: string;
      date?: string;
      language?: string;
      age?: number;
    };
    const category =
      body.category && isLobbyCategory(body.category)
        ? normalizeLobbyCategory(body.category) ?? "all"
        : "all";
    const lobby = await quickJoinLobby(user.id, {
      category,
      date: body.date ?? null,
      language: body.language ?? null,
      age: body.age ?? null,
      userId: user.id,
    });
    return jsonOk({ lobby });
  } catch (error) {
    if (isDbUnavailable(error)) return jsonError("Baza danych niedostępna.", 503);
    const msg = error instanceof Error ? error.message : "Nie znaleziono lobby.";
    return jsonError(msg, 400);
  }
}
