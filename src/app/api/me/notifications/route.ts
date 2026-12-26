import { getSessionUser } from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api";
import { listUserNotifications, markNotificationsRead } from "@/server/lobby-notify";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return jsonError("Wymagane logowanie.", 401);
  return jsonOk({ notifications: await listUserNotifications(user.id) });
}

export async function PATCH() {
  const user = await getSessionUser();
  if (!user) return jsonError("Wymagane logowanie.", 401);
  await markNotificationsRead(user.id);
  return jsonOk({ ok: true });
}
