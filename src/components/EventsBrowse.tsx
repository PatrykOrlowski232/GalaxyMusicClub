"use client";

import { useEffect, useMemo, useState } from "react";
import { EventCard } from "@/components/EventCard";
import type { ClubEvent } from "@/data/events";
import { nowWallClock } from "@/lib/datetime";
import { useLocale } from "@/hooks/useLocale";

const WEEKDAYS_PL = ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"] as const;
const WEEKDAYS_EN = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;
const WEEKDAYS_ES = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"] as const;

type ViewMode = "upcoming" | "archive";

function eventDayKey(event: ClubEvent): string {
  return event.date;
}

function monthLabel(year: number, month: number, locale: string): string {
  const tag = locale === "en" ? "en-GB" : locale === "es" ? "es-ES" : "pl-PL";
  return new Intl.DateTimeFormat(tag, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month, 1)));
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

function isPastEvent(event: ClubEvent, today: string): boolean {
  return event.date < today;
}

function initialMonth(
  events: ClubEvent[],
  mode: ViewMode,
): { year: number; month: number } {
  const now = nowWallClock();
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth();
  const today = toKey(y, m, now.getUTCDate());

  const pool =
    mode === "archive"
      ? events.filter((e) => isPastEvent(e, today))
      : events.filter((e) => !isPastEvent(e, today));

  if (!pool.length) return { year: y, month: m };

  const hasThisMonth = pool.some((e) => {
    const [ey, em] = e.date.split("-").map(Number);
    return ey === y && em === m + 1;
  });
  if (hasThisMonth) return { year: y, month: m };

  const sorted = [...pool].sort((a, b) =>
    mode === "archive"
      ? b.date.localeCompare(a.date)
      : a.date.localeCompare(b.date),
  );
  const pick = sorted[0]!;
  const [ey, em] = pick.date.split("-").map(Number);
  return { year: ey!, month: em! - 1 };
}

export function EventsBrowse({ events }: { events: ClubEvent[] }) {
  const { t, locale } = useLocale();
  const [mode, setMode] = useState<ViewMode>("upcoming");
  const today = todayKey();

  const scopedEvents = useMemo(() => {
    const filtered =
      mode === "archive"
        ? events.filter((e) => isPastEvent(e, today))
        : events.filter((e) => !isPastEvent(e, today));
    return [...filtered].sort((a, b) =>
      mode === "archive"
        ? b.date.localeCompare(a.date) || b.time.localeCompare(a.time)
        : a.date.localeCompare(b.date) || a.time.localeCompare(b.time),
    );
  }, [events, mode, today]);

  const start = useMemo(
    () => initialMonth(events, mode),
    // only recompute when mode or event set identity changes meaningfully
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mode, events],
  );
  const [year, setYear] = useState(start.year);
  const [month, setMonth] = useState(start.month);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  useEffect(() => {
    const next = initialMonth(events, mode);
    setYear(next.year);
    setMonth(next.month);
    setSelectedDay(null);
  }, [mode, events]);

  const byDay = useMemo(() => {
    const map = new Map<string, ClubEvent[]>();
    for (const event of scopedEvents) {
      const key = eventDayKey(event);
      const list = map.get(key) ?? [];
      list.push(event);
      map.set(key, list);
    }
    return map;
  }, [scopedEvents]);

  const monthEvents = useMemo(() => {
    const prefix = `${year}-${pad2(month + 1)}-`;
    return scopedEvents.filter((e) => e.date.startsWith(prefix));
  }, [scopedEvents, year, month]);

  const visible = useMemo(() => {
    if (!selectedDay) return monthEvents;
    return monthEvents.filter((e) => e.date === selectedDay);
  }, [monthEvents, selectedDay]);

  const totalDays = daysInMonth(year, month);
  const lead = mondayFirstWeekday(year, month, 1);
  const cells: Array<{ day: number | null; key: string | null }> = [];
  for (let i = 0; i < lead; i++) cells.push({ day: null, key: null });
  for (let d = 1; d <= totalDays; d++) {
    cells.push({ day: d, key: toKey(year, month, d) });
  }
  while (cells.length % 7 !== 0) cells.push({ day: null, key: null });

  function shiftMonth(delta: number) {
    const d = new Date(Date.UTC(year, month + delta, 1));
    setYear(d.getUTCFullYear());
    setMonth(d.getUTCMonth());
    setSelectedDay(null);
  }

  function onDayClick(key: string) {
    if (!byDay.has(key)) {
      setSelectedDay(null);
      return;
    }
    setSelectedDay((prev) => (prev === key ? null : key));
  }

  const weekdays =
    locale === "en" ? WEEKDAYS_EN : locale === "es" ? WEEKDAYS_ES : WEEKDAYS_PL;

  return (
    <div>
      <div
        className="mt-8 flex w-fit max-w-full flex-wrap gap-1 border border-white/15 p-1"
        role="group"
        aria-label={t.events.title}
      >
        <button
          type="button"
          onClick={() => setMode("upcoming")}
          className={`px-3 py-1.5 text-xs tracking-wider transition ${
            mode === "upcoming"
              ? "bg-white text-black"
              : "text-galaxy-muted hover:text-white"
          }`}
        >
          {t.events.upcoming}
        </button>
        <button
          type="button"
          onClick={() => setMode("archive")}
          className={`px-3 py-1.5 text-xs tracking-wider transition ${
            mode === "archive"
              ? "bg-white text-black"
              : "text-galaxy-muted hover:text-white"
          }`}
        >
          {t.events.archive}
        </button>
      </div>

      <div className="mt-6 border border-white/10 bg-black/40 p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => shiftMonth(-1)}
            className="border border-white/20 px-3 py-2 text-sm tracking-wider text-white transition hover:border-galaxy-magenta hover:text-galaxy-pink"
            aria-label="←"
          >
            ←
          </button>
          <div className="text-center">
            <p className="font-[family-name:var(--font-display)] text-lg tracking-wide capitalize sm:text-xl">
              {monthLabel(year, month, locale)}
            </p>
            <p className="mt-1 text-xs tracking-wider text-galaxy-muted uppercase">
              {monthEvents.length === 0
                ? t.events.noEventsMonth
                : `${monthEvents.length}`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => shiftMonth(1)}
            className="border border-white/20 px-3 py-2 text-sm tracking-wider text-white transition hover:border-galaxy-magenta hover:text-galaxy-pink"
            aria-label="→"
          >
            →
          </button>
        </div>

        <div className="mt-6 grid grid-cols-7 gap-1 text-center text-[11px] tracking-wider text-galaxy-muted uppercase sm:gap-2 sm:text-xs">
          {weekdays.map((d) => (
            <div key={d} className="py-1">
              {d}
            </div>
          ))}
        </div>

        <div className="mt-1 grid grid-cols-7 gap-1 sm:gap-2">
          {cells.map((cell, i) => {
            if (cell.day == null || !cell.key) {
              return <div key={`e-${i}`} className="aspect-square" />;
            }
            const dayEvents = byDay.get(cell.key) ?? [];
            const hasEvent = dayEvents.length > 0;
            const selected = selectedDay === cell.key;
            const isToday = cell.key === today;
            const posterUrl =
              dayEvents.find((e) => e.graphicUrl)?.graphicUrl ?? null;

            return (
              <button
                key={cell.key}
                type="button"
                onClick={() => onDayClick(cell.key!)}
                disabled={!hasEvent}
                title={
                  hasEvent
                    ? dayEvents.map((e) => e.title).join(", ")
                    : undefined
                }
                className={[
                  "relative aspect-square overflow-hidden text-sm transition",
                  hasEvent
                    ? "cursor-pointer"
                    : "cursor-default text-galaxy-muted/40",
                  selected ? "ring-2 ring-galaxy-magenta" : "",
                  isToday && !selected ? "ring-1 ring-galaxy-pink/60" : "",
                  !hasEvent ? "bg-transparent" : posterUrl ? "" : "bg-white/5",
                ].join(" ")}
              >
                {posterUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={posterUrl}
                    alt=""
                    className={[
                      "absolute inset-0 h-full w-full object-cover",
                      selected ? "opacity-90" : "opacity-80",
                      "transition group-hover:opacity-100",
                    ].join(" ")}
                  />
                ) : null}
                {hasEvent ? (
                  <span
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/35"
                    aria-hidden
                  />
                ) : null}
                <span
                  className={[
                    "relative z-[1] flex h-full flex-col items-center justify-center font-[family-name:var(--font-display)] tabular-nums",
                    hasEvent ? "text-white drop-shadow" : "",
                    selected && !posterUrl ? "text-black" : "",
                  ].join(" ")}
                >
                  {cell.day}
                  {hasEvent && dayEvents.length > 1 ? (
                    <span className="mt-0.5 text-[9px] tracking-wider text-white/90">
                      +{dayEvents.length - 1}
                    </span>
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>

        {selectedDay ? (
          <p className="mt-4 text-center text-xs text-galaxy-muted">
            {t.events.dayFilter}:{" "}
            <span className="text-galaxy-pink">{selectedDay}</span>
            {" · "}
            <button
              type="button"
              onClick={() => setSelectedDay(null)}
              className="underline transition hover:text-white"
            >
              {t.events.showMonth}
            </button>
          </p>
        ) : null}
      </div>

      <div className="mt-12">
        {visible.length === 0 ? (
          <p className="border-t border-white/10 py-10 text-sm text-galaxy-muted">
            {mode === "archive"
              ? t.events.archiveEmpty
              : t.events.upcomingEmpty}
          </p>
        ) : (
          visible.map((event) => (
            <EventCard
              key={event.slug}
              event={event}
              archived={mode === "archive"}
            />
          ))
        )}
      </div>
    </div>
  );
}
