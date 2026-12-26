"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { LobbyCard } from "@/data/lobbies";
import { LobbyTypeIcon, lobbyCategoryLabel } from "@/components/LobbyTypeIcon";
import { useAuth } from "@/hooks/useMockAuth";
import { useLocale } from "@/hooks/useLocale";
import { formatLobbyPrice, formatLobbyWhen } from "@/lib/lobbies";
import { LOBBY_PRODUCT } from "@/lib/lobby-product";
import { galaxyAccountPath, galaxyLobbyPath, isGalaxyAppPath } from "@/lib/pwa";

type ChatMessage = {
  id: number;
  userId: number;
  body: string;
  author: string;
};

export function LobbyDetail({ lobbyId }: { lobbyId: number }) {
  const { t, locale } = useLocale();
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const invite = searchParams.get("invite");
  const accountHref = galaxyAccountPath(pathname);
  const listHref = galaxyLobbyPath(pathname);
  const [lobby, setLobby] = useState<LobbyCard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [promoCode, setPromoCode] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = invite ? `?invite=${encodeURIComponent(invite)}` : "";
      const res = await fetch(`/api/lobbies/${lobbyId}${qs}`, { credentials: "include" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? t.lobby.missing);
        setLobby(null);
        return;
      }
      setLobby(data.lobby ?? null);
    } catch {
      setError(t.lobby.loadError);
      setLobby(null);
    } finally {
      setLoading(false);
    }
  }, [invite, lobbyId, t.lobby.loadError, t.lobby.missing]);

  const loadChat = useCallback(async () => {
    if (!user) return;
    const res = await fetch(`/api/lobbies/${lobbyId}/messages`, { credentials: "include" });
    if (!res.ok) return;
    const data = await res.json();
    setMessages(data.messages ?? []);
  }, [lobbyId, user]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (lobby?.joined) void loadChat();
  }, [lobby?.joined, loadChat]);

  async function join() {
    if (!user) {
      router.push(accountHref);
      return;
    }
    if (!lobby) return;
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch(`/api/lobbies/${lobbyId}/join`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fromApp: isGalaxyAppPath(pathname),
          promoCode: promoCode || undefined,
          invite: invite || undefined,
          action: lobby.full ? "waitlist" : lobby.joinMode === "approval" ? "request" : "pay",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNotice(data.error ?? t.lobby.joinError);
        return;
      }
      if (data.url) {
        window.location.assign(data.url);
        return;
      }
      setNotice(lobby.full ? "Jesteś na liście rezerwowej." : "Wysłano prośbę o dołączenie.");
      await load();
    } catch {
      setNotice(t.lobby.joinError);
    } finally {
      setBusy(false);
    }
  }

  async function leave() {
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch(`/api/lobbies/${lobbyId}/join`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) {
        setNotice(data.error ?? t.lobby.leaveError);
        return;
      }
      setNotice(data.refunded ? "Opuściłeś lobby. Zwrot został zlecony." : t.lobby.leftOk);
      await load();
    } catch {
      setNotice(t.lobby.leaveError);
    } finally {
      setBusy(false);
    }
  }

  async function sendMessage() {
    if (!draft.trim()) return;
    const res = await fetch(`/api/lobbies/${lobbyId}/messages`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: draft }),
    });
    const data = await res.json();
    if (res.ok) {
      setMessages(data.messages ?? []);
      setDraft("");
    } else {
      setNotice(data.error ?? "Nie wysłano wiadomości.");
    }
  }

  async function sendSurvey() {
    const res = await fetch(`/api/lobbies/${lobbyId}/survey`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rating, comment }),
    });
    const data = await res.json();
    setNotice(res.ok ? "Dziękujemy za opinię." : (data.error ?? "Nie zapisano ankiety."));
  }

  if (loading) {
    return (
      <p className="mx-auto max-w-lg px-4 py-10 text-sm text-galaxy-muted">{t.loading}…</p>
    );
  }

  if (error || !lobby) {
    return (
      <div className="mx-auto max-w-lg px-4 py-10">
        <p className="text-sm text-rose-300">{error ?? t.lobby.missing}</p>
        <Link href={listHref} className="mt-4 inline-block text-sm text-lobby-red-soft">
          {t.lobby.back}
        </Link>
      </div>
    );
  }

  const fill = lobby.capacity > 0 ? Math.min(100, (lobby.occupied / lobby.capacity) * 100) : 0;
  const inviteUrl =
    typeof window !== "undefined" && lobby.inviteCode
      ? `${window.location.origin}${pathname}?invite=${lobby.inviteCode}`
      : "";

  return (
    <div className="mx-auto max-w-lg bg-black px-4 py-6 text-white">
      <Link href={listHref} className="text-xs tracking-wider text-lobby-red-soft hover:text-white">
        ← {t.lobby.back}
      </Link>

      <div className="mt-5 overflow-hidden rounded-[24px] border border-lobby-red/30 bg-[#16080a]">
        <div className="h-1 bg-white/8">
          <div className="h-full bg-lobby-red" style={{ width: `${fill}%` }} />
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs tracking-[0.3em] text-lobby-red-soft uppercase">Lobby</p>
              <h1 className="mt-2 font-[family-name:var(--font-display)] text-2xl tracking-wide">
                {lobby.title}
              </h1>
              <p className="mt-2 text-sm text-galaxy-muted">
                {formatLobbyWhen(lobby.startsAt, locale)}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-lobby-red/15 px-2.5 py-1 text-[11px] tracking-wide text-lobby-red-soft">
              <LobbyTypeIcon category={lobby.category} />
              {lobbyCategoryLabel(lobby.category, locale)}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-white/70">
            <span className="rounded-full bg-white/8 px-2 py-1">{lobby.status}</span>
            <span className="rounded-full bg-white/8 px-2 py-1">
              {lobby.occupied}/{lobby.capacity} · min. {lobby.minCapacity}
            </span>
            {lobby.language ? (
              <span className="rounded-full bg-white/8 px-2 py-1">{lobby.language}</span>
            ) : null}
            {lobby.tableLabel ? (
              <span className="rounded-full bg-white/8 px-2 py-1">stolik {lobby.tableLabel}</span>
            ) : null}
          </div>

          <section className="mt-6">
            <h2 className="text-xs tracking-[0.2em] text-lobby-red-soft uppercase">
              {t.lobby.description}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white">{lobby.description}</p>
          </section>

          <section className="mt-5">
            <h2 className="text-xs tracking-[0.2em] text-lobby-red-soft uppercase">
              {t.lobby.criteria}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white">{lobby.criteria}</p>
          </section>

          <section className="mt-5 text-sm text-white/80">
            <p>Pakiet: {LOBBY_PRODUCT.packageItems.join(", ")}.</p>
            {lobby.ageMin || lobby.ageMax ? (
              <p className="mt-1">
                Wiek: {lobby.ageMin ?? 18}–{lobby.ageMax ?? "∞"}
              </p>
            ) : null}
            {lobby.musicPrefs ? <p className="mt-1">Muzyka: {lobby.musicPrefs}</p> : null}
            {lobby.budget ? <p className="mt-1">Budżet: {lobby.budget}</p> : null}
            {lobby.tags ? <p className="mt-1">Tagi: {lobby.tags}</p> : null}
          </section>

          <section className="mt-5 border-t border-white/10 pt-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm">
                  {lobby.drinkName} · {Math.round(lobby.drinkPrice)} zł
                </p>
                <p className="mt-1 text-xs tracking-wide text-lobby-red-soft">
                  {lobby.freeEntry ? t.lobby.freeEntry : t.lobby.paidEntry}
                </p>
                <p className="mt-3 text-xs tracking-[0.2em] text-lobby-red-soft uppercase">
                  {t.lobby.fee}
                </p>
              </div>
              <p className="font-[family-name:var(--font-display)] text-2xl tracking-wide text-lobby-red-soft">
                {formatLobbyPrice(lobby.pricePerPerson)}
              </p>
            </div>
            <p className="mt-1 text-right text-[11px] text-galaxy-muted">{t.lobby.perPersonFull}</p>
          </section>

          {!lobby.joined ? (
            <input
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="Kod rabatowy"
              className="mt-4 w-full rounded-full border border-white/15 bg-black px-4 py-2 text-sm"
            />
          ) : null}

          {notice ? <p className="mt-4 text-sm text-lobby-red-soft">{notice}</p> : null}

          {lobby.joined ? (
            <button
              type="button"
              disabled={busy}
              onClick={() => void leave()}
              className="mt-5 w-full rounded-full border border-lobby-red/50 py-3 text-sm tracking-wide text-white transition hover:border-lobby-red disabled:opacity-60"
            >
              {busy ? t.lobby.working : t.lobby.leave}
            </button>
          ) : (
            <button
              type="button"
              disabled={busy}
              onClick={() => void join()}
              className="mt-5 w-full rounded-full bg-lobby-red py-3 text-sm font-semibold tracking-wide text-white transition hover:bg-lobby-red/90 disabled:cursor-not-allowed disabled:bg-lobby-red/40"
            >
              {busy
                ? t.lobby.working
                : lobby.full
                  ? "Lista rezerwowa"
                  : lobby.joinMode === "approval"
                    ? "Poproś o miejsce"
                    : `${t.lobby.joinPay} · ${formatLobbyPrice(lobby.pricePerPerson)}`}
            </button>
          )}

          {lobby.joined && inviteUrl ? (
            <p className="mt-4 break-all text-xs text-galaxy-muted">Zaproszenie: {inviteUrl}</p>
          ) : null}

          {!user ? (
            <p className="mt-4 text-center text-sm text-galaxy-muted">
              {t.lobby.loginHint}{" "}
              <Link href={accountHref} className="text-lobby-red-soft hover:text-white">
                {t.nav.account}
              </Link>
            </p>
          ) : null}
        </div>
      </div>

      {lobby.joined ? (
        <section className="mt-6 rounded-[24px] border border-white/10 p-4">
          <h2 className="text-xs tracking-[0.2em] text-lobby-red-soft uppercase">Czat grupy</h2>
          <ul className="mt-3 max-h-56 space-y-2 overflow-y-auto text-sm">
            {messages.map((message) => (
              <li key={message.id}>
                <span className="text-lobby-red-soft">{message.author}: </span>
                {message.body}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="flex-1 rounded-full border border-white/15 bg-black px-3 py-2 text-sm"
              placeholder="Napisz do grupy"
            />
            <button
              type="button"
              onClick={() => void sendMessage()}
              className="rounded-full bg-lobby-red px-4 py-2 text-sm"
            >
              Wyślij
            </button>
          </div>
        </section>
      ) : null}

      {lobby.joined && lobby.status === "COMPLETED" ? (
        <section className="mt-6 rounded-[24px] border border-white/10 p-4">
          <h2 className="text-xs tracking-[0.2em] text-lobby-red-soft uppercase">Ankieta</h2>
          <input
            type="number"
            min={1}
            max={5}
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="mt-3 w-full rounded-full border border-white/15 bg-black px-3 py-2 text-sm"
          />
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-white/15 bg-black px-3 py-2 text-sm"
            placeholder="Jak było?"
          />
          <button
            type="button"
            onClick={() => void sendSurvey()}
            className="mt-3 rounded-full border border-lobby-red/50 px-4 py-2 text-sm"
          >
            Wyślij opinię
          </button>
        </section>
      ) : null}
    </div>
  );
}
