import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { isDbUnavailable, jsonError, jsonOk } from "@/lib/api";
import {
  cancelLobbyMeeting,
  getPublishedLobby,
  updateUserLobby,
} from "@/server/lobbies";

type Props = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Props) {
  try {
    const { id: raw } = await params;
    const lobbyId = Number(raw);
    if (!Number.isInteger(lobbyId) || lobbyId <= 0) {
      return jsonError("Nieprawidłowe lobby.", 400);
    }

    const user = await getSessionUser();
    const invite = new URL(request.url).searchParams.get("invite");
    const lobby = await getPublishedLobby(lobbyId, user?.id ?? null, invite);
    if (!lobby) return jsonError("To lobby nie jest dostępne.", 404);
    return jsonOk({ lobby });
  } catch (error) {
    if (isDbUnavailable(error)) return jsonError("Baza danych niedostępna.", 503);
    console.error(error);
    return jsonError("Nie udało się pobrać lobby.", 500);
  }
}

const patchSchema = z.object({
  title: z.string().min(3).max(200).optional(),
  description: z.string().max(2000).optional(),
  startsAt: z.string().optional(),
  isPublished: z.boolean().optional(),
});

export async function PATCH(request: Request, { params }: Props) {
  try {
    const user = await getSessionUser();
    if (!user) return jsonError("Zaloguj się.", 401);
    const lobbyId = Number((await params).id);
    if (!Number.isInteger(lobbyId) || lobbyId <= 0) {
      return jsonError("Nieprawidłowe lobby.", 400);
    }
    const body = patchSchema.parse(await request.json());
    await updateUserLobby(lobbyId, user.id, body);
    return jsonOk({ ok: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return jsonError(error.issues[0]?.message ?? "Nieprawidłowe dane.");
    }
    const msg = error instanceof Error ? error.message : "Nie zapisano zmian.";
    return jsonError(msg, 400);
  }
}

export async function DELETE(_request: Request, { params }: Props) {
  try {
    const user = await getSessionUser();
    if (!user) return jsonError("Zaloguj się.", 401);
    const lobbyId = Number((await params).id);
    if (!Number.isInteger(lobbyId) || lobbyId <= 0) {
      return jsonError("Nieprawidłowe lobby.", 400);
    }
    await cancelLobbyMeeting(lobbyId, user.id);
    return jsonOk({ ok: true });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Nie anulowano lobby.";
    return jsonError(msg, 400);
  }
}
