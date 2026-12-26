import { getSessionUser } from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api";
import { submitLobbySurvey } from "@/server/lobby-social";

type Props = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Props) {
  try {
    const user = await getSessionUser();
    if (!user) return jsonError("Zaloguj się.", 401);
    const lobbyId = Number((await params).id);
    const body = (await request.json()) as { rating?: number; comment?: string };
    await submitLobbySurvey(lobbyId, user.id, Number(body.rating), body.comment);
    return jsonOk({ ok: true });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Nie zapisano ankiety.";
    return jsonError(msg, 400);
  }
}
