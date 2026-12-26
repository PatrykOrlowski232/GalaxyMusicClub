"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function CancelInner() {
  const params = useSearchParams();
  const reservationId = params.get("reservation_id");
  const orderId = params.get("order_id");
  const type = params.get("type");
  const isLounge = type === "lounge";
  const isBar = type === "bar";
  const isLobby = type === "lobby";
  const lobbyId = params.get("lobby_id");
  const fromApp = params.get("from") === "app";
  const lobbyListHref = fromApp ? "/app/lobby" : "/lobby";
  const [done, setDone] = useState(
    (!reservationId || !isLounge) && (!orderId || !isBar) && (!lobbyId || !isLobby),
  );

  useEffect(() => {
    if (isLounge && reservationId) {
      void (async () => {
        try {
          await fetch("/api/lounges/reservations", {
            method: "DELETE",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ reservationId: Number(reservationId) }),
          });
        } catch {
          /* ignore — użytkownik i tak anulował płatność */
        } finally {
          setDone(true);
        }
      })();
      return;
    }
    if (isBar && orderId) {
      void (async () => {
        try {
          await fetch("/api/bar/orders", {
            method: "DELETE",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderId: Number(orderId) }),
          });
        } catch {
          /* ignore — użytkownik i tak anulował płatność */
        } finally {
          setDone(true);
        }
      })();
      return;
    }
    if (isLobby && lobbyId) {
      void (async () => {
        try {
          await fetch(`/api/lobbies/${lobbyId}/join?pending=1`, {
            method: "DELETE",
            credentials: "include",
          });
        } catch {
          /* ignore — użytkownik i tak anulował płatność */
        } finally {
          setDone(true);
        }
      })();
    }
  }, [reservationId, orderId, lobbyId, isLounge, isBar, isLobby]);

  return (
    <div className="galaxy-bg flex min-h-dvh items-center justify-center px-4 pt-16">
      <div className="w-full max-w-lg text-center">
        <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">Checkout</p>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl tracking-wide">
          Płatność anulowana
        </h1>
        <p className="mt-4 text-sm text-galaxy-muted">
          {isLobby
            ? done
              ? "Opłata nie została pobrana. Miejsce w lobby zostało zwolnione — możesz spróbować ponownie."
              : "Zwalniamy nieopłacone miejsce w lobby…"
            : isBar
              ? done
                ? "Nic nie zostało pobrane. Możesz wrócić do baru i złożyć zamówienie ponownie."
                : "Anulujemy nieopłacone zamówienie z baru…"
              : isLounge
                ? done
                  ? "Zaliczka nie została pobrana. Rezerwacja loży została zwolniona — możesz spróbować ponownie."
                  : "Anulujemy nieopłaconą rezerwację loży…"
                : "Nic nie zostało pobrane. Możesz wrócić do eventu i spróbować ponownie."}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href={isLobby ? lobbyListHref : isBar ? "/app/bar" : "/aktualnosci"}
            className="galaxy-glow bg-white px-6 py-3 text-sm font-semibold tracking-wider text-black"
          >
            {isLobby ? "Wróć do lobby" : isBar ? "Wróć do baru" : "Wróć do eventów"}
          </Link>
          <Link
            href={isLobby || isBar ? "/app/konto" : "/konto"}
            className="border border-white/20 px-6 py-3 text-sm tracking-wider text-white"
          >
            Konto
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutCancelPage() {
  return (
    <Suspense
      fallback={
        <div className="galaxy-bg flex min-h-dvh items-center justify-center px-4 pt-16">
          <p className="text-sm text-galaxy-muted">Ładowanie…</p>
        </div>
      }
    >
      <CancelInner />
    </Suspense>
  );
}
