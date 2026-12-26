import { getSessionUser } from "@/lib/auth";
import { isDbUnavailable, jsonError, jsonOk } from "@/lib/api";
import { getBarOrderContext } from "@/server/bar-orders";

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) return jsonError("Zaloguj się, aby zamówić do stolika.", 401);
    return jsonOk(await getBarOrderContext(user.id));
  } catch (error) {
    if (isDbUnavailable(error)) return jsonError("Baza niedostępna.", 503);
    console.error(error);
    return jsonError("Nie udało się sprawdzić lobby i rezerwacji.", 500);
  }
}
