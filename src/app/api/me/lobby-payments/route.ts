import { getSessionUser } from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api";
import { listUserLobbyPayments } from "@/server/lobbies";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return jsonError("Wymagane logowanie.", 401);
  return jsonOk({ payments: await listUserLobbyPayments(user.id) });
}
