"use client";

import Link from "next/link";
import { Suspense } from "react";
import { formatEventDate, statusLabel, type ClubEvent } from "@/data/events";
import { LoungeBookingForm } from "@/components/LoungeBookingForm";
import { TicketPurchase } from "@/components/TicketPurchase";
import { EventArtwork } from "@/components/EventArtwork";
import { SmartImage } from "@/components/SmartImage";
import { useLocale } from "@/hooks/useLocale";

export function EventDetailView({ event }: { event: ClubEvent }) {
  const { t, locale } = useLocale();
  const startIso =
    event.startsAt ??
    `${event.date}T${event.time?.length === 5 ? `${event.time}:00` : event.time || "00:00:00"}`;
  const floorsCount = event.floorsCount ?? event.floors?.length ?? 0;

  return (
    <article className="mx-auto max-w-4xl">
      <Link
        href="/aktualnosci"
        className="text-sm tracking-wider text-galaxy-muted transition hover:text-white"
      >
        ← {t.eventPage.back}
      </Link>

      <p className="mt-10 text-xs tracking-[0.3em] text-galaxy-events uppercase">
        <time dateTime={startIso}>
          {formatEventDate(event.date, locale)} · {event.time}
        </time>
      </p>
      <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl tracking-wide sm:text-5xl">
        {event.title}
      </h1>

      <div className="mt-8 overflow-hidden border border-white/10">
        <div className="aspect-[16/10] sm:aspect-[16/9]">
          <EventArtwork event={event} />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
        <span className="border border-galaxy-events/40 px-3 py-1 tracking-wider text-galaxy-events uppercase">
          {statusLabel(event.status, locale)}
        </span>
        <span className="text-galaxy-muted">{event.venue}</span>
        {floorsCount > 0 ? (
          <span className="text-galaxy-muted">
            {floorsCount} {floorsCount === 1 ? t.eventPage.floorOne : t.eventPage.floorMany}
          </span>
        ) : null}
      </div>

      <p className="mt-10 text-base leading-relaxed text-galaxy-muted">
        {event.description}
      </p>

      {event.floors && event.floors.length > 0 ? (
        <div className="mt-12 border-t border-white/10 pt-8">
          <h2 className="font-[family-name:var(--font-display)] text-lg tracking-wide">
            {t.eventPage.floorsTitle}
          </h2>
          <ul className="mt-6 space-y-5">
            {event.floors.map((floor) => (
              <li key={floor.levelId} className="border-l border-white/15 pl-4">
                <p className="text-sm tracking-wider text-galaxy-events uppercase">
                  {(() => {
                    const match = floor.levelName.match(/(\d+)/);
                    return match ? t.eventPage.floorLabel(Number(match[1])) : floor.levelName;
                  })()}
                </p>
                <p className="mt-1 text-base text-white">
                  {floor.musicType ?? t.eventPage.styleTba}
                </p>
                {floor.lineup.length > 0 ? (
                  <p className="mt-1 text-sm text-galaxy-muted">
                    {floor.lineup.join(" · ")}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-12 border-t border-white/10 pt-8">
        <h2 className="font-[family-name:var(--font-display)] text-lg tracking-wide">
          {t.eventPage.lineup}
        </h2>
        <ul className="mt-4 space-y-6">
          {(event.artists && event.artists.length > 0
            ? event.artists
            : event.lineup.map((name, i) => ({
                id: i,
                name,
                info: null as string | null,
                photoUrl: null as string | null,
              }))
          ).map((artist) => (
            <li key={artist.id} className="flex gap-4">
              {artist.photoUrl ? (
                <SmartImage
                  src={artist.photoUrl}
                  alt={artist.name}
                  width={96}
                  height={96}
                  className="h-20 w-20 shrink-0 object-cover sm:h-24 sm:w-24"
                  sizes="96px"
                />
              ) : (
                <div className="flex h-20 w-20 shrink-0 items-center justify-center bg-white/5 text-xs tracking-wider text-galaxy-muted uppercase sm:h-24 sm:w-24">
                  DJ
                </div>
              )}
              <div className="min-w-0 pt-0.5">
                <p className="text-lg text-white">{artist.name}</p>
                {artist.info ? (
                  <p className="mt-1 max-w-xl text-sm leading-relaxed text-galaxy-muted">
                    {artist.info}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12 space-y-6 border-t border-white/10 pt-8">
        <h2 className="font-[family-name:var(--font-display)] text-lg tracking-wide">
          {t.eventPage.tickets}
        </h2>
        <Suspense
          fallback={<p className="text-sm text-galaxy-muted">{t.eventPage.loadingOffer}</p>}
        >
          <TicketPurchase
            levels={event.ticketLevels ?? []}
            soldOut={event.status === "wyprzedane"}
          />
        </Suspense>
        <Link
          href="/promotorzy"
          className="inline-block text-sm tracking-wider text-galaxy-muted transition hover:text-galaxy-events"
        >
          {t.eventPage.promoterHint}
        </Link>
      </div>

      {event.id ? (
        <div className="mt-12 space-y-6 border-t border-white/10 pt-8">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-lg tracking-wide">
              {t.eventPage.loungeTitle}
            </h2>
            <p className="mt-2 text-sm text-galaxy-muted">{t.eventPage.loungeIntro}</p>
          </div>
          <LoungeBookingForm
            compact
            presetEvent={{
              id: event.id,
              title: event.title,
              startsAt: event.startsAt,
            }}
          />
        </div>
      ) : (
        <div className="mt-12 border-t border-white/10 pt-8">
          <Link
            href="/loze"
            className="text-sm tracking-wider text-galaxy-pink hover:underline"
          >
            {t.eventPage.loungeTitle} →
          </Link>
        </div>
      )}
    </article>
  );
}
