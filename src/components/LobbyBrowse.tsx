"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { LobbyCard } from "@/data/lobbies";
import { LobbyTypeIcon, lobbyCategoryLabel } from "@/components/LobbyTypeIcon";
import { useAuth } from "@/hooks/useMockAuth";
import { useLocale } from "@/hooks/useLocale";
import { LOBBY_CATEGORIES, formatLobbyPrice, formatLobbyWhen } from "@/lib/lobbies";
import { LOBBY_PRODUCT } from "@/lib/lobby-product";
import { galaxyAccountPath, galaxyLobbyDetailPath, isGalaxyAppPath } from "@/lib/pwa";

type Filter = "all" | (typeof LOBBY_CATEGORIES)[number];

function PersonIcon({ filled }: { filled: boolean }) {
  return (
    <span
      className={`inline-flex size-7 items-center justify-center rounded-full ring-2 ring-[#16080a] ${
        filled
          ? "bg-lobby-red text-white"
          : "border border-white/20 bg-[#241012] text-white/30"
      }`}
      aria-hidden
    >
      <svg viewBox="0 0 24 24" className="size-3.5 fill-current">
        <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4 0-7 2-7 4.5V20h14v-1.5C19 16 16 14 12 14Z" />
      </svg>
    </span>
  );
}

export function LobbyBrowse() {
  const { t, locale } = useLocale();
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const accountHref = galaxyAccountPath(pathname);
  const fromApp = isGalaxyAppPath(pathname);
  const createHref = fromApp ? "/app/lobby/nowe" : "/lobby/nowe";
  const [filter, setFilter] = useState<Filter>("all");
  const [date, setDate] = useState("");
  const [language, setLanguage] = useState("");
  const [age, setAge] = useState("");
  const [lobbies, setLobbies] = useState<LobbyCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams();
      if (filter !== "all") qs.set("category", filter);
      if (date) qs.set("date", date);
      if (language) qs.set("language", language);
      if (age) qs.set("age", age);
      const res = await fetch(`/api/lobbies${qs.size ? `?${qs}` : ""}`, {
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? t.lobby.loadError);
        setLobbies([]);
        return;
      }
      setLobbies(data.lobbies ?? []);
    } catch {
      setError(t.lobby.loadError);
      setLobbies([]);
    } finally {
      setLoading(false);
    }
  }, [age, date, filter, language, t.lobby.loadError]);

  useEffect(() => {
    void load();
  }, [load]);

  const filters = useMemo(
    () =>
      [
        { id: "all" as const, label: t.lobby.filterAll },
        ...LOBBY_CATEGORIES.map((id) => ({
          id,
          label: lobbyCategoryLabel(id, locale),
        })),
      ] as const,
    [locale, t.lobby.filterAll],
  );

  async function join(lobby: LobbyCard) {
    if (!user) {
      router.push(accountHref);
      return;
    }
    setBusyId(lobby.id);
    setNotice(null);
    try {
      const res = await fetch(`/api/lobbies/${lobby.id}/join`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fromApp,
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
      setBusyId(null);
    }
  }

  async function leave(lobby: LobbyCard) {
    setBusyId(lobby.id);
    setNotice(null);
    try {
      const res = await fetch(`/api/lobbies/${lobby.id}/join`, {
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
      setBusyId(null);
    }
  }

  async function quickJoin() {
    if (!user) {
      router.push(accountHref);
      return;
    }
    setNotice(null);
    try {
      const res = await fetch("/api/lobbies/quick-join", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: filter === "all" ? undefined : filter,
          date: date || undefined,
          language: language || undefined,
          age: age ? Number(age) : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNotice(data.error ?? "Brak wolnego lobby.");
        return;
      }
      router.push(galaxyLobbyDetailPath(pathname, data.lobby.id));
    } catch {
      setNotice("Nie udało się dopasować lobby.");
    }
  }

  return (
    <div className="bg-black text-white">
      <section className="relative isolate min-h-[220px] overflow-hidden sm:min-h-[280px]">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/lobby-poster.jpg"
          aria-hidden
        >
          <source src="/lobby.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/45 to-black" />
        <div className="relative mx-auto flex min-h-[220px] max-w-lg flex-col items-center justify-center px-4 py-10 text-center sm:min-h-[280px]">
          <p className="font-[family-name:var(--font-display)] text-3xl tracking-[0.28em] sm:text-4xl">
            GALAXY
          </p>
          <p className="mt-2 text-xs tracking-[0.45em] text-lobby-red-soft">LOBBY</p>
          <p className="mt-4 max-w-xs text-sm text-white/85">{t.lobby.tagline}</p>
        </div>
      </section>

      <div className={`mx-auto px-4 pb-24 ${fromApp ? "max-w-lg" : "max-w-5xl"}`}>
        <div className="mt-4 rounded-[20px] border border-lobby-red/20 bg-[#16080a] p-4 text-sm text-white/80">
          <p className="text-xs tracking-[0.25em] text-lobby-red-soft uppercase">Pakiet</p>
          <p className="mt-2">
            {LOBBY_PRODUCT.packageItems.join(" · ")}. Cena to udział w butelce przy pełnej
            grupie. Zwrot przy rezygnacji do 24 h przed startem.
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href={createHref}
            className="rounded-full bg-lobby-red px-4 py-2 text-xs tracking-wide text-white"
          >
            Utwórz lobby
          </Link>
          <button
            type="button"
            onClick={() => void quickJoin()}
            className="rounded-full border border-lobby-red/50 px-4 py-2 text-xs tracking-wide"
          >
            Quick Join
          </button>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-full border border-white/15 bg-black px-3 py-2 text-sm"
          />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="rounded-full border border-white/15 bg-black px-3 py-2 text-sm"
          >
            <option value="">Język: dowolny</option>
            <option value="pl">Polski</option>
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
          <input
            type="number"
            min={18}
            max={99}
            placeholder="Wiek"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="rounded-full border border-white/15 bg-black px-3 py-2 text-sm"
          />
        </div>

        <div className="mt-4 flex gap-4 overflow-x-auto border-b border-white/10 pt-2 text-sm">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`shrink-0 border-b-2 pb-3 transition ${
                filter === item.id
                  ? "border-lobby-red text-white"
                  : "border-transparent text-galaxy-muted hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {notice ? <p className="mt-4 text-sm text-lobby-red-soft">{notice}</p> : null}

        {loading ? (
          <p className="mt-8 text-sm text-galaxy-muted">{t.loading}…</p>
        ) : error ? (
          <p className="mt-8 text-sm text-rose-300">{error}</p>
        ) : lobbies.length === 0 ? (
          <p className="mt-8 text-sm text-galaxy-muted">{t.lobby.empty}</p>
        ) : (
          <ul className={`mt-5 ${fromApp ? "space-y-4" : "grid gap-4 md:grid-cols-2"}`}>
            {lobbies.map((lobby) => {
              const fill = lobby.capacity > 0 ? Math.min(100, (lobby.occupied / lobby.capacity) * 100) : 0;
              return (
                <li
                  key={lobby.id}
                  className={`overflow-hidden rounded-[24px] border bg-[#16080a] ${
                    lobby.joined
                      ? "border-lobby-red/50 shadow-[0_0_24px_rgba(225,29,46,0.18)]"
                      : "border-lobby-red/20"
                  }`}
                >
                  <div className="h-1 bg-white/8">
                    <div className="h-full bg-lobby-red" style={{ width: `${fill}%` }} />
                  </div>

                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="font-[family-name:var(--font-display)] text-lg tracking-wide">
                          <Link
                            href={galaxyLobbyDetailPath(pathname, lobby.id)}
                            className="hover:text-lobby-red-soft"
                          >
                            {lobby.title}
                          </Link>
                        </h2>
                        <p className="mt-1 text-sm text-galaxy-muted">
                          {formatLobbyWhen(lobby.startsAt, locale)}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-lobby-red/15 px-2.5 py-1 text-[11px] tracking-wide text-lobby-red-soft">
                        <LobbyTypeIcon category={lobby.category} />
                        {lobbyCategoryLabel(lobby.category, locale)}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2 text-[11px] tracking-wide text-white/70">
                      <span className="rounded-full bg-white/8 px-2 py-1">{lobby.status}</span>
                      <span className="rounded-full bg-white/8 px-2 py-1">
                        {lobby.freeSeats} wolnych
                      </span>
                      {lobby.language ? (
                        <span className="rounded-full bg-white/8 px-2 py-1">{lobby.language}</span>
                      ) : null}
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <div className="flex min-w-0 flex-1 -space-x-1.5 overflow-hidden">
                        {Array.from({ length: lobby.capacity }).map((_, i) => (
                          <PersonIcon key={i} filled={i < lobby.occupied} />
                        ))}
                      </div>
                      <p className="shrink-0 rounded-full bg-white/8 px-2.5 py-1 text-xs text-white/85">
                        {lobby.occupied}/{lobby.capacity}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-white/10 pt-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 text-sm">
                          <p>
                            {lobby.drinkName} · {Math.round(lobby.drinkPrice)} zł
                          </p>
                          <p className="mt-1 text-xs tracking-wide text-lobby-red-soft">
                            {lobby.freeEntry ? t.lobby.freeEntry : t.lobby.paidEntry}
                          </p>
                        </div>
                        <p className="shrink-0 font-[family-name:var(--font-display)] text-xl tracking-wide text-lobby-red-soft">
                          {formatLobbyPrice(lobby.pricePerPerson)}
                        </p>
                      </div>
                      <p className="mt-1 text-right text-[11px] text-galaxy-muted">
                        {t.lobby.perPersonFull}
                      </p>
                    </div>

                    {lobby.joined ? (
                      <button
                        type="button"
                        disabled={busyId === lobby.id}
                        onClick={() => void leave(lobby)}
                        className="mt-4 w-full rounded-full border border-lobby-red/50 py-3 text-sm tracking-wide text-white transition hover:border-lobby-red disabled:opacity-60"
                      >
                        {busyId === lobby.id ? t.lobby.working : t.lobby.leave}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={busyId === lobby.id}
                        onClick={() => void join(lobby)}
                        className="mt-4 w-full rounded-full bg-lobby-red py-3 text-sm font-semibold tracking-wide text-white transition hover:bg-lobby-red/90 disabled:cursor-not-allowed disabled:bg-lobby-red/40"
                      >
                        {busyId === lobby.id
                          ? t.lobby.working
                          : lobby.full
                            ? "Lista rezerwowa"
                            : lobby.joinMode === "approval"
                              ? "Poproś o miejsce"
                              : `${t.lobby.joinPay} · ${formatLobbyPrice(lobby.pricePerPerson)}`}
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {!user ? (
          <p className="mt-8 text-center text-sm text-galaxy-muted">
            {t.lobby.loginHint}{" "}
            <Link href={accountHref} className="text-lobby-red-soft hover:text-white">
              {t.nav.account}
            </Link>
          </p>
        ) : null}
      </div>
    </div>
  );
}
