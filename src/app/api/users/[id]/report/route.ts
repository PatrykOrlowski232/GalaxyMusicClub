import { getSessionUser } from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api";
import { reportUser } from "@/server/lobby-social";

type Props = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Props) {
  const user = await getSessionUser();
  if (!user) return jsonError("Zaloguj się.", 401);
  const targetId = Number((await params).id);
  const body = (await request.json()) as { reason?: string; lobbyId?: number };
  if (!body.reason?.trim()) return jsonError("Podaj powód zgłoszenia.");
  await reportUser({
    reporterId: user.id,
    targetUserId: targetId,
    lobbyId: body.lobbyId ?? null,
    reason: body.reason.trim(),
  });
  return jsonOk({ ok: true });
}
