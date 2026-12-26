"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LobbyProfileCard } from "@/components/LobbyProfileCard";
import { TicketActions } from "@/components/TicketActions";
import { useAuth } from "@/hooks/useMockAuth";
import { formatEventDateTimePl } from "@/lib/datetime";
import { galaxyLobbyPath, isGalaxyAppPath } from "@/lib/pwa";

type Reservation = {
  id: number;
  loungeName: string;
  levelName: string;
  eventId: number;
  eventTitle: string;
  eventStartsAt: string;
  status: string;
  fullPrice: number | null;
  depositAmount: number | null;
  depositPaid: boolean;
  createdAt: string;
};

type ActiveTicket = {
  id: number;
  number: string;
  price: string;
  ticketType: string;
  eventId: number;
  eventTitle: string;
  eventStartsAt: string;
  createdAt: string;
};

type UserLobby = {
  id: number;
  title: string;
  category: string;
  startsAt: string | null;
  drinkName: string;
  drinkPrice: number;
  capacity: number;
  pricePerPerson: number;
};

type BarOrder = {
  id: number;
  tableLabel: string;
  destinationLabel: string;
  total: number;
  status: string;
  items: Array<{ name: string; quantity: number }>;
};

function formatWhen(iso: string) {
  if (!iso) return "—";
  try {
    return formatEventDateTimePl(iso);
  } catch {
    return "—";
  }
}

export function ProfilePanel() {
  const { user, logout, refresh } = useAuth();
  const pathname = usePathname();
  const lobbyHref = galaxyLobbyPath(pathname);
  const eventsHref = isGalaxyAppPath(pathname) ? "/app/eventy" : "/aktualnosci";
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [activeTickets, setActiveTickets] = useState<ActiveTicket[]>([]);
  const [userLobbies, setUserLobbies] = useState<UserLobby[]>([]);
  const [barOrders, setBarOrders] = useState<BarOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newsletter, setNewsletter] = useState(false);
  const [newsletterSaving, setNewsletterSaving] = useState(false);
  const [newsletterMsg, setNewsletterMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setNewsletter(Boolean(user.isNewsletterMember));
  }, [user]);

  useEffect(() => {
    if (!user) return;
    void (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/me/overview", { credentials: "include" });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error ?? "Nie udało się pobrać danych.");
          return;
        }
        setReservations(data.reservations ?? []);
        setActiveTickets(data.activeTickets ?? []);
        setUserLobbies(data.lobbies ?? []);
        setBarOrders(data.barOrders ?? []);
      } catch {
        setError("Baza / API niedostępne.");
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  async function toggleNewsletter(next: boolean) {
    setNewsletterSaving(true);
    setNewsletterMsg(null);
    try {
      const res = await fetch("/api/me/newsletter", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ subscribed: next }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNewsletterMsg(data.error ?? "Nie udało się zapisać.");
        return;
      }
      setNewsletter(Boolean(data.isNewsletterMember));
      setNewsletterMsg(
        next
          ? "Zapisano — otrzymasz materiały promocyjne."
          : "Wypisano z newslettera.",
      );
      await refresh();
    } catch {
      setNewsletterMsg("Błąd połączenia.");
    } finally {
      setNewsletterSaving(false);
    }
  }

  if (!user) return null;

  const isPromoter = user.roles.includes("Promotor");

  return (
    <div className="mx-auto w-full max-w-2xl">
      <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">Twój profil</p>
      <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl tracking-wide">
        {user.email}
      </h2>

      <dl className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-galaxy-muted">ID</dt>
          <dd>{user.id}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-galaxy-muted">Rola</dt>
          <dd>
            {user.roles.length
              ? user.roles.map((role) => (role === "Customer" ? "Gość" : role)).join(", ")
              : "Gość"}
          </dd>
        </div>
      </dl>

      <LobbyProfileCard />

      <div className="mt-8 border border-white/10 p-5">
        <p className="text-xs tracking-[0.25em] text-galaxy-pink uppercase">
          Newsletter
        </p>
        <p className="mt-2 text-sm text-galaxy-muted">
          Zapis = zgoda na materiały promocyjne. Możesz wypisać się w każdej chwili
          (zgodnie z regulaminem).
        </p>
        <label className="mt-4 flex items-center gap-3 text-sm text-white">
          <input
            type="checkbox"
            checked={newsletter}
            disabled={newsletterSaving}
            onChange={(e) => void toggleNewsletter(e.target.checked)}
            className="size-4 accent-galaxy-magenta"
          />
          {newsletter ? "Jesteś zapisany/a do newslettera" : "Nie jesteś w newsletterze"}
        </label>
        {newsletterMsg ? (
          <p className="mt-2 text-xs text-galaxy-muted">{newsletterMsg}</p>
        ) : null}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/promotorzy"
          className="border border-white/20 px-5 py-3 text-sm tracking-wider text-white transition hover:border-galaxy-magenta hover:text-galaxy-pink"
        >
          {isPromoter ? "Panel promotora" : "Dołącz do programu promotorskiego"}
        </Link>
        <button
          type="button"
          onClick={() => void logout()}
          className="border border-white/20 px-5 py-3 text-sm tracking-wider text-galaxy-muted transition hover:border-white/40 hover:text-white"
        >
          Wyloguj
        </button>
      </div>

      <section className="mt-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">Bilety</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl tracking-wide">
              Aktywne bilety
            </h2>
          </div>
          <Link href={eventsHref} className="text-xs tracking-wider text-galaxy-muted hover:text-white">
            Wydarzenia →
          </Link>
        </div>

        {loading ? (
          <p className="mt-4 text-sm text-galaxy-muted">Ładowanie…</p>
        ) : error ? (
          <p className="mt-4 text-sm text-rose-300">{error}</p>
        ) : activeTickets.length === 0 ? (
          <p className="mt-4 text-sm text-galaxy-muted">
            Brak aktywnych biletów (niewykorzystanych i nieanulowanych).
          </p>
        ) : (
          <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {activeTickets.map((ticket) => (
              <li
                key={ticket.id}
                className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-[family-name:var(--font-display)] tracking-wide text-white">
                    {ticket.eventTitle}
                  </p>
                  <p className="mt-1 text-sm text-galaxy-muted">
                    {ticket.ticketType} · {ticket.number}
                  </p>
                </div>
                <div className="flex flex-col items-stretch gap-1 sm:items-end">
                  <div className="text-sm text-galaxy-muted sm:text-right">
                    <p>{formatWhen(ticket.eventStartsAt)}</p>
                    <p className="text-galaxy-pink">{ticket.price} zł</p>
                  </div>
                  <TicketActions
                    ticketId={ticket.id}
                    ticketNumber={ticket.number}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">Loże</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl tracking-wide">
              Twoje rezerwacje
            </h2>
          </div>
          <Link href={eventsHref} className="text-xs tracking-wider text-galaxy-muted hover:text-white">
            Zarezerwuj →
          </Link>
        </div>

        {loading ? (
          <p className="mt-4 text-sm text-galaxy-muted">Ładowanie…</p>
        ) : error ? (
          <p className="mt-4 text-sm text-rose-300">{error}</p>
        ) : reservations.length === 0 ? (
          <p className="mt-4 text-sm text-galaxy-muted">
            Brak rezerwacji lóż. Rezerwację złożysz na stronie wybranego eventu.
          </p>
        ) : (
          <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {reservations.map((reservation) => (
              <li
                key={reservation.id}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-[family-name:var(--font-display)] tracking-wide text-white">
                    {reservation.loungeName}
                  </p>
                  <p className="mt-1 text-sm text-galaxy-muted">
                    {reservation.levelName} · {reservation.eventTitle}
                  </p>
                </div>
                <div className="text-sm text-galaxy-muted sm:text-right">
                  <p>{formatWhen(reservation.eventStartsAt)}</p>
                  <p className="uppercase tracking-wider text-galaxy-pink">
                    {reservation.status}
                  </p>
                  {reservation.depositAmount != null ? (
                    <p className="mt-1 text-xs">
                      Zaliczka {reservation.depositAmount.toLocaleString("pl-PL")} zł
                      {reservation.depositPaid ? " · opłacona" : " · oczekuje"}
                      {reservation.fullPrice != null
                        ? ` / ${reservation.fullPrice.toLocaleString("pl-PL")} zł`
                        : ""}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">Bar</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl tracking-wide">
              Zamówienia do stolika
            </h2>
          </div>
        </div>
        {loading ? (
          <p className="mt-4 text-sm text-galaxy-muted">Ładowanie…</p>
        ) : barOrders.length === 0 ? (
          <p className="mt-4 text-sm text-galaxy-muted">Brak zamówień z baru.</p>
        ) : (
          <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {barOrders.map((order) => (
              <li key={order.id} className="py-4 text-sm">
                <p className="text-white">
                  #{order.id} · stolik {order.tableLabel} · {order.total.toLocaleString("pl-PL")} zł
                </p>
                <p className="mt-1 text-galaxy-muted">
                  {order.destinationLabel} · {order.status === "Paid" ? "Opłacone" : order.status === "Cancelled" ? "Anulowane" : "Oczekuje na płatność"}
                </p>
                <p className="mt-1 text-galaxy-muted">
                  {order.items.map((item) => `${item.quantity}× ${item.name}`).join(", ")}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] text-lobby-red-soft uppercase">Lobby</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl tracking-wide">
              Twoje grupy
            </h2>
          </div>
          <Link href={lobbyHref} className="text-xs tracking-wider text-galaxy-muted hover:text-white">
            Lobby →
          </Link>
        </div>

        {loading ? (
          <p className="mt-4 text-sm text-galaxy-muted">Ładowanie…</p>
        ) : error ? (
          <p className="mt-4 text-sm text-rose-300">{error}</p>
        ) : userLobbies.length === 0 ? (
          <p className="mt-4 text-sm text-galaxy-muted">
            Nie jesteś jeszcze w żadnym lobby. Dołącz na stronie Lobby.
          </p>
        ) : (
          <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {userLobbies.map((lobby) => (
              <li
                key={lobby.id}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-[family-name:var(--font-display)] tracking-wide text-white">
                    {lobby.title}
                  </p>
                  <p className="mt-1 text-sm text-galaxy-muted">
                    {lobby.drinkName} · {lobby.capacity} os.
                  </p>
                </div>
                <div className="text-sm text-galaxy-muted sm:text-right">
                  <p>{lobby.startsAt ? formatWhen(lobby.startsAt) : "—"}</p>
                  <p className="text-lobby-red-soft">
                    {lobby.pricePerPerson.toLocaleString("pl-PL")} zł / os.
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
