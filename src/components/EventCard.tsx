"use client";

import Link from "next/link";
import {
  formatEventDate,
  statusLabel,
  type ClubEvent,
} from "@/data/events";
import { SmartImage } from "@/components/SmartImage";
import { useLocale } from "@/hooks/useLocale";

const statusStyles: Record<ClubEvent["status"], string> = {
  bilety: "text-galaxy-pink border-galaxy-magenta/40",
  guestlist: "text-sky-300 border-sky-400/40",
  wyprzedane: "text-galaxy-muted border-white/15",
};

export function EventCard({
  event,
  archived = false,
}: {
  event: ClubEvent;
  archived?: boolean;
}) {
  const { t, locale } = useLocale();
  const floors = event.floors ?? [];
  const floorsCount = event.floorsCount ?? floors.length;

  return (
    <article className="group border-b border-white/10 py-8 first:border-t">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-stretch sm:justify-between">
        <div className="flex min-w-0 flex-1 gap-4 sm:gap-5">
          {event.graphicUrl ? (
            <Link
              href={`/eventy/${event.slug}`}
              className="relative block h-28 w-20 shrink-0 overflow-hidden border border-white/10 bg-[#0a0614] sm:h-36 sm:w-28"
              aria-label={event.title}
            >
              <SmartImage
                src={event.graphicUrl}
                alt={event.title}
                width={224}
                height={288}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                sizes="112px"
              />
            </Link>
          ) : null}

          <div className="min-w-0 flex-1 self-center">
            <p className="text-xs tracking-[0.25em] text-galaxy-muted uppercase">
              {formatEventDate(event.date, locale)} · {event.time}
              {floorsCount > 0
                ? ` · ${floorsCount} ${floorsCount === 1 ? t.eventPage.floorOne : t.eventPage.floorMany}`
                : ""}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl tracking-wide text-white sm:text-3xl">
              <Link
                href={`/eventy/${event.slug}`}
                className="transition hover:text-galaxy-pink"
              >
                {event.title}
              </Link>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-galaxy-muted">
              {event.lineup.join(" · ")}
            </p>
            {floors.length > 0 ? (
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-galaxy-muted">
                {floors.map((floor) => (
                  <li key={floor.levelId}>
                    <span className="text-galaxy-pink">{floor.levelName}</span>
                    {floor.musicType ? <span> · {floor.musicType}</span> : null}
                  </li>
                ))}
              </ul>
            ) : event.musicType ? (
              <p className="mt-3 text-xs text-galaxy-muted">
                {event.musicType}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex items-center gap-4 sm:self-end">
          <span
            className={`border px-3 py-1 text-xs tracking-wider uppercase ${
              archived
                ? "border-white/20 text-galaxy-muted"
                : statusStyles[event.status]
            }`}
          >
            {archived ? t.events.archiveBadge : statusLabel(event.status, locale)}
          </span>
          <Link
            href={`/eventy/${event.slug}`}
            className={
              archived
                ? "border border-white/20 px-5 py-2.5 text-sm tracking-wider text-white transition hover:border-galaxy-magenta hover:text-galaxy-pink"
                : "galaxy-glow bg-white px-5 py-2.5 text-sm font-semibold tracking-wider text-black transition hover:bg-galaxy-pink"
            }
          >
            {archived || event.status === "wyprzedane"
              ? t.events.details
              : t.buyTicket}
          </Link>
        </div>
      </div>
    </article>
  );
}
