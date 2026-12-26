import { getSessionUser } from "@/lib/auth";
import { isDbUnavailable, jsonError, jsonOk } from "@/lib/api";
import { getUserActiveTickets, getUserReservations } from "@/server/queries";
import { listUserLobbies } from "@/server/lobbies";
import { listUserBarOrders } from "@/server/bar-orders";

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) return jsonError("Wymagane logowanie.", 401);

    const [reservations, activeTickets, userLobbies, barOrders] = await Promise.all([
      getUserReservations(user.id),
      getUserActiveTickets(user.id),
      listUserLobbies(user.id),
      listUserBarOrders(user.id),
    ]);

    return jsonOk({ reservations, activeTickets, lobbies: userLobbies, barOrders });
  } catch (error) {
    if (isDbUnavailable(error)) {
      return jsonError("Baza danych niedostępna.", 503);
    }
    console.error(error);
    return jsonError("Nie udało się pobrać danych konta.", 500);
  }
}
