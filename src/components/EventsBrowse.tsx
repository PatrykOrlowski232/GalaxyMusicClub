"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { SmartImage } from "@/components/SmartImage";
import type { ClubEvent } from "@/data/events";
import { nowWallClock } from "@/lib/datetime";
import { useLocale } from "@/hooks/useLocale";

const WEEKDAYS_PL = ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"] as const;
const WEEKDAYS_EN = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;
const WEEKDAYS_ES = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"] as const;
const SAVED_KEY = "galaxy-saved-events";

function monthLabel(year: number, month: number, locale: string): string {
  const tag = locale === "en" ? "en-GB" : locale === "es" ? "es-ES" : "pl-PL";
  const label = new Intl.DateTimeFormat(tag, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month, 1)));
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function weekdayTime(date: string, time: string, locale: string): string {
  const tag = locale === "en" ? "en-GB" : locale === "es" ? "es-ES" : "pl-PL";
  const weekday = new Intl.DateTimeFormat(tag, {
    weekday: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
  return `${weekday.charAt(0).toUpperCase()}${weekday.slice(1)} · ${time}`;
}

function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
}

function mondayFirstWeekday(year: number, month: number, day: number): number {
  const sun0 = new Date(Date.UTC(year, month, day)).getUTCDay();
  return (sun0 + 6) % 7;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function toKey(year: number, month: number, day: number): string {
  return `${year}-${pad2(month + 1)}-${pad2(day)}`;
}

function todayKey(): string {
  const n = nowWallClock();
  return toKey(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate());
}

function initialMonth(events: ClubEvent[]): { year: number; month: number } {
  const now = nowWallClock();
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth();
  const today = toKey(y, m, now.getUTCDate());
  const upcoming = events
    .filter((event) => event.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const pick = upcoming[0] ?? events[0];
  if (!pick) return { year: y, month: m };
  const [ey, em] = pick.date.split("-").map(Number);
  return { year: ey!, month: em! - 1 };
}

function EventPoster({
  event,
  className,
  sizes,
}: {
  event: ClubEvent;
  className: string;
  sizes: string;
}) {
  if (!event.graphicUrl) {
    return (
      <div
        className={className}
        style={{
          background:
            "radial-gradient(circle at 35% 30%, rgba(139,61,255,0.45), transparent 55%), radial-gradient(circle at 70% 70%, rgba(233,30,140,0.28), transparent 50%), #0a0614",
        }}
      />
    );
  }
  return (
    <SmartImage
      src={event.graphicUrl}
      alt=""
      fill
      sizes={sizes}
      className={`${className} object-cover`}
    />
  );
}

function EventActions({ event }: { event: ClubEvent }) {
  const { t } = useLocale();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      const list = raw ? (JSON.parse(raw) as string[]) : [];
      setSaved(list.includes(event.slug));
    } catch {
      setSaved(false);
    }
  }, [event.slug]);

  async function share() {
    const url = `${window.location.origin}/eventy/${event.slug}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: event.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
    } catch {
      // Udostępnianie anulowane.
    }
  }

  function toggleSave() {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      const list = raw ? (JSON.parse(raw) as string[]) : [];
      const next = list.includes(event.slug)
        ? list.filter((slug) => slug !== event.slug)
        : [...list, event.slug];
      localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      setSaved(next.includes(event.slug));
    } catch {
      setSaved((value) => !value);
    }
  }

  return (
    <div className="absolute top-3 right-3 z-[2] flex gap-2">
      <button
        type="button"
        onClick={(click) => {
          click.preventDefault();
          click.stopPropagation();
          void share();
        }}
        aria-label={t.events.share}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 16V5" />
          <path d="m8 8 4-4 4 4" />
          <path d="M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
        </svg>
      </button>
      <button
        type="button"
        onClick={(click) => {
          click.preventDefault();
          click.stopPropagation();
          toggleSave();
        }}
        aria-label={saved ? t.events.saved : t.events.save}
        aria-pressed={saved}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8">
          <path d="M7 4h10v16l-5-3-5 3V4z" />
        </svg>
      </button>
    </div>
  );
}

export function EventsBrowse({ events }: { events: ClubEvent[] }) {
  const { t, locale } = useLocale();
  const today = todayKey();
  const [showArchive, setShowArchive] = useState(false);
  const start = useMemo(() => initialMonth(events), [events]);
  const [year, setYear] = useState(start.year);
  const [month, setMonth] = useState(start.month);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const upcoming = useMemo(
    () =>
      events
        .filter((event) => event.date >= today)
        .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time)),
    [events, today],
  );
  const archive = useMemo(
    () =>
      events
        .filter((event) => event.date < today)
        .sort((a, b) => b.date.localeCompare(a.date) || b.time.localeCompare(a.time)),
    [events, today],
  );

  const featured = upcoming[0] ?? null;
  const rest = upcoming.slice(1, 3);
  const visibleUpcoming = selectedDay
    ? events
        .filter((event) => event.date === selectedDay)
        .sort((a, b) => a.time.localeCompare(b.time))
    : rest;

  const byDay = useMemo(() => {
    const map = new Map<string, ClubEvent[]>();
    for (const event of events) {
      const list = map.get(event.date) ?? [];
      list.push(event);
      map.set(event.date, list);
    }
    return map;
  }, [events]);

  const totalDays = daysInMonth(year, month);
  const lead = mondayFirstWeekday(year, month, 1);
  const cells: Array<{ day: number | null; key: string | null }> = [];
  for (let i = 0; i < lead; i++) cells.push({ day: null, key: null });
  for (let d = 1; d <= totalDays; d++) cells.push({ day: d, key: toKey(year, month, d) });
  while (cells.length % 7 !== 0) cells.push({ day: null, key: null });

  const weekdays =
    locale === "en" ? WEEKDAYS_EN : locale === "es" ? WEEKDAYS_ES : WEEKDAYS_PL;

  function shiftMonth(delta: number) {
    const next = new Date(Date.UTC(year, month + delta, 1));
    setYear(next.getUTCFullYear());
    setMonth(next.getUTCMonth());
    setSelectedDay(null);
  }

  return (
    <div>
      {featured ? (
        <Link
          href={`/eventy/${featured.slug}`}
          className="relative mt-4 block overflow-hidden rounded-2xl"
        >
          <div className="relative aspect-[16/10] bg-[#140816] sm:aspect-[16/9]">
            <EventPoster event={featured} className="absolute inset-0 h-full w-full" sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <EventActions event={featured} />
            <div className="absolute right-4 bottom-4 left-4">
              <p className="text-[11px] tracking-[0.22em] text-white/80 uppercase">
                {t.events.nearest}
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl tracking-wide text-white uppercase sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-1 flex items-center gap-2 text-sm text-white/90">
                {weekdayTime(featured.date, featured.time, locale)}
                <span aria-hidden>›</span>
              </p>
            </div>
          </div>
        </Link>
      ) : (
        <p className="mt-8 text-sm text-galaxy-muted">{t.events.upcomingEmpty}</p>
      )}

      {visibleUpcoming.length > 0 ? (
        <section className="mt-8">
          <h2 className="text-lg font-semibold text-white">
            {selectedDay && selectedDay < today
              ? t.events.archive
              : t.events.upcomingHeading}
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
            {visibleUpcoming.map((event) => (
              <Link
                key={event.slug}
                href={`/eventy/${event.slug}`}
                className="group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#140816]">
                  <EventPoster event={event} className="absolute inset-0 h-full w-full" sizes="50vw" />
                  <EventActions event={event} />
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-base tracking-wide text-white uppercase sm:text-lg">
                  {event.title}
                </h3>
                <p className="text-sm text-galaxy-muted">
                  {weekdayTime(event.date, event.time, locale)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-10">
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-lg font-semibold text-white">{t.events.calendarHeading}</h2>
          <div className="flex items-center gap-2 text-sm text-white">
            <button type="button" onClick={() => shiftMonth(-1)} aria-label="←" className="px-1 text-galaxy-muted hover:text-white">
              ‹
            </button>
            <span>{monthLabel(year, month, locale)}</span>
            <button type="button" onClick={() => shiftMonth(1)} aria-label="→" className="px-1 text-galaxy-muted hover:text-white">
              ›
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-2 text-center text-xs text-galaxy-muted">
          {weekdays.map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-7 gap-2">
          {cells.map((cell, index) => {
            if (cell.day == null || !cell.key) {
              return <div key={`empty-${index}`} className="h-10" />;
            }
            const hasEvent = byDay.has(cell.key);
            const selected = selectedDay === cell.key;
            return (
              <button
                key={cell.key}
                type="button"
                disabled={!hasEvent}
                onClick={() =>
                  setSelectedDay((prev) => (prev === cell.key ? null : cell.key))
                }
                className={[
                  "h-10 rounded-lg text-sm tabular-nums transition",
                  hasEvent
                    ? "bg-[#8b3dff] text-white hover:bg-[#9d5cff]"
                    : "cursor-default bg-[#1a1a1a] text-white/70",
                  selected ? "ring-2 ring-white" : "",
                ].join(" ")}
              >
                {cell.day}
              </button>
            );
          })}
        </div>
      </section>

      <div className="mt-6">
        <button
          type="button"
          onClick={() => setShowArchive((value) => !value)}
          className="text-xs tracking-wider text-galaxy-muted uppercase hover:text-white"
        >
          {t.events.archive}
        </button>
        {showArchive ? (
          <div className="mt-4 grid grid-cols-2 gap-3">
            {archive.length === 0 ? (
              <p className="col-span-2 text-sm text-galaxy-muted">{t.events.archiveEmpty}</p>
            ) : (
              archive.map((event) => (
                <Link key={event.slug} href={`/eventy/${event.slug}`} className="block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#140816]">
                    <EventPoster event={event} className="absolute inset-0 h-full w-full" sizes="50vw" />
                  </div>
                  <h3 className="mt-2 text-sm text-white">{event.title}</h3>
                </Link>
              ))
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
