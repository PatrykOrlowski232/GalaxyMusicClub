"use client";

import { formatEventDate, type ClubEvent } from "@/data/events";
import { useLocale } from "@/hooks/useLocale";

export function EventArtwork({
  event,
  compact = false,
  className = "",
}: {
  event: ClubEvent;
  compact?: boolean;
  className?: string;
}) {
  const { locale } = useLocale();
  const lineup = event.lineup.filter(Boolean).slice(0, compact ? 2 : 3).join(" · ");
  const [, month, day] = event.date.split("-");
  const dateLabel = compact
    ? `${day}.${month} · ${event.time}`
    : `${formatEventDate(event.date, locale)} · ${event.time}`;

  return (
    <div
      className={`relative isolate flex h-full w-full flex-col justify-between overflow-hidden bg-[#08040e] p-4 sm:p-5 ${
        compact ? "pt-10" : ""
      } ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(circle at 20% 15%, rgba(192,132,252,0.38), transparent 42%), radial-gradient(circle at 85% 80%, rgba(233,30,140,0.28), transparent 46%), linear-gradient(180deg, #120816 0%, #08040e 100%)",
        }}
      />
      <div className="relative">
        {compact ? null : (
          <p className="text-[10px] tracking-[0.32em] text-white/55 uppercase">
            Galaxy · Gdańsk
          </p>
        )}
        <p className="mt-2 text-[11px] tracking-[0.18em] text-galaxy-events uppercase">
          {dateLabel}
        </p>
      </div>
      <div className="relative">
        <p
          className={`font-[family-name:var(--font-display)] tracking-wide text-white uppercase ${
            compact ? "text-xl sm:text-2xl" : "text-3xl sm:text-4xl"
          }`}
        >
          {event.title}
        </p>
        {lineup && !compact ? (
          <p className="mt-2 text-xs tracking-wide text-white/70 sm:text-sm">{lineup}</p>
        ) : null}
      </div>
    </div>
  );
}
