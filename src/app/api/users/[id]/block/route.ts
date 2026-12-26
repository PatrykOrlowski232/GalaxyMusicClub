import { getSessionUser } from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api";
import { blockUser } from "@/server/lobby-social";

type Props = { params: Promise<{ id: string }> };

export async function POST(_request: Request, { params }: Props) {
  const user = await getSessionUser();
  if (!user) return jsonError("Zaloguj się.", 401);
  const targetId = Number((await params).id);
  try {
    await blockUser(user.id, targetId);
    return jsonOk({ ok: true });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Nie zablokowano.";
    return jsonError(msg, 400);
  }
}
