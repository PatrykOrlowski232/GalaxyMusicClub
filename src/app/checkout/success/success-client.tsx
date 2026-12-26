"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function CheckoutSuccessClient() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const orderId = params.get("order_id");
  const reservationId = params.get("reservation_id");
  const type = params.get("type");
  const free = params.get("free");
  const isLounge = type === "lounge" || !!reservationId;
  const isBar = type === "bar";
  const isLobby = type === "lobby";
  const lobbyId = params.get("lobby_id");
  const fromApp = params.get("from") === "app";
  const lobbyHref = lobbyId
    ? `${fromApp ? "/app/lobby" : "/lobby"}/${lobbyId}`
    : fromApp
      ? "/app/lobby"
      : "/lobby";
  const [status, setStatus] = useState<"syncing" | "ok" | "error">(
    free ? "ok" : sessionId ? "syncing" : "ok",
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId || free) return;
    void (async () => {
      try {
        const res = await fetch(
          `/api/checkout/sync?session_id=${encodeURIComponent(sessionId)}`,
          { credentials: "include" },
        );
        const data = await res.json();
        if (!res.ok) {
          setError(data.error ?? "Nie udało się potwierdzić płatności.");
          setStatus("error");
          return;
        }
        setStatus("ok");
      } catch {
        setError("Błąd synchronizacji płatności.");
        setStatus("error");
      }
    })();
  }, [sessionId, free]);

  const okMessage = isLobby
    ? "Opłata za lobby przyjęta. Jesteś w grupie."
    : isBar
      ? `Zamówienie z baru jest opłacone${orderId ? ` (#${orderId})` : ""}. Kelner przyniesie je do stolika.`
      : isLounge
        ? `Zaliczka za lożę przyjęta${reservationId ? ` (rezerwacja #${reservationId})` : ""}. Status: Confirmed.`
        : `Bilety są w Twoim koncie${orderId ? ` (order #${orderId})` : ""}.`;

  const syncingMessage = isLobby
    ? "Chwilę — zapisujemy opłatę i dodajemy Cię do lobby."
    : isBar
      ? "Chwilę — zapisujemy płatność za zamówienie z baru."
      : isLounge
        ? "Chwilę — zapisujemy zaliczkę i potwierdzamy rezerwację loży."
        : "Chwilę — zapisujemy zamówienie i wystawiamy bilety.";

  return (
    <div className="galaxy-bg flex min-h-dvh items-center justify-center px-4 pt-16">
      <div className="w-full max-w-lg text-center">
        <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">Checkout</p>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl tracking-wide">
          {status === "syncing"
            ? "Potwierdzamy płatność…"
            : status === "ok"
              ? "Płatność przyjęta"
              : "Problem z potwierdzeniem"}
        </h1>
        <p className="mt-4 text-sm text-galaxy-muted">
          {status === "ok"
            ? okMessage
            : status === "syncing"
              ? syncingMessage
              : error}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href={isLobby ? lobbyHref : isBar ? "/app/konto" : "/konto"}
            className="galaxy-glow bg-white px-6 py-3 text-sm font-semibold tracking-wider text-black"
          >
            {isLobby ? "Otwórz lobby" : isBar ? "Moje zamówienia" : isLounge ? "Moje rezerwacje" : "Moje bilety"}
          </Link>
          <Link
            href={isLobby ? (fromApp ? "/app/lobby" : "/lobby") : isBar ? "/app/bar" : "/aktualnosci"}
            className="border border-white/20 px-6 py-3 text-sm tracking-wider text-white"
          >
            {isLobby ? "Lista lobby" : isBar ? "Bar" : "Wydarzenia"}
          </Link>
        </div>
      </div>
    </div>
  );
}
