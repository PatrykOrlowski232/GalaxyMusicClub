"use client";

import Link from "next/link";
import { EventArtwork } from "@/components/EventArtwork";
import { formatEventDate, type ClubEvent } from "@/data/events";
import { useLocale } from "@/hooks/useLocale";

export function HomeFeaturedSection({
  featured,
}: {
  featured: ClubEvent | null;
}) {
  const { t, locale } = useLocale();

  if (!featured) {
    return (
      <section className="border-y border-white/10 bg-black">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">
            {t.home.nearestEvent}
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl tracking-wide sm:text-4xl">
            {t.home.soonTitle}
          </h2>
          <Link
            href="/aktualnosci"
            className="mt-8 inline-block border border-white/20 px-6 py-3 text-sm tracking-wider text-white transition hover:border-galaxy-magenta hover:text-galaxy-pink"
          >
            {t.home.calendar}
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="border-y border-white/10 bg-black">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div>
          <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">
            {t.home.nearestEvent}
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl tracking-wide sm:text-4xl">
            {featured.title}
          </h2>
          <p className="mt-3 text-sm text-galaxy-muted">
            {formatEventDate(featured.date, locale)} · {featured.time}
          </p>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-galaxy-muted">
            {featured.description}
          </p>
          <Link
            href={`/eventy/${featured.slug}`}
            className="galaxy-glow mt-8 inline-block bg-white px-6 py-3 text-sm font-semibold tracking-wider text-black transition hover:bg-galaxy-pink"
          >
            {t.buyTicket}
          </Link>
        </div>
        <Link
          href={`/eventy/${featured.slug}`}
          className="relative block min-h-72 overflow-hidden border border-white/10"
        >
          <div className="absolute inset-0">
            <EventArtwork event={featured} />
          </div>
        </Link>
      </div>
    </section>
  );
}

export function HomeExploreSection() {
  const { t } = useLocale();
  const items = [
    { href: "/lobby", title: t.nav.lobby, body: t.home.exploreLobby, accent: "text-lobby-red-soft" },
    { href: "/bar", title: t.nav.bar, body: t.home.exploreBar, accent: "text-galaxy-bar" },
    { href: "/app", title: t.nav.app, body: t.home.exploreApp, accent: "text-galaxy-orange" },
    { href: "/wynajem", title: t.nav.venue, body: t.home.exploreClub, accent: "text-galaxy-magenta" },
  ];

  return (
    <section className="border-y border-white/10 bg-black">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">
          {t.home.exploreEyebrow}
        </p>
        <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl tracking-wide">
          {t.home.exploreTitle}
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border border-white/10 bg-white/[0.02] p-5 transition hover:border-white/25"
            >
              <p className={`text-xs tracking-[0.22em] uppercase ${item.accent}`}>{item.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{item.body}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeJoinSection() {
  const { t } = useLocale();

  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">
        {t.home.joinEyebrow}
      </p>
      <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-3xl tracking-wide">
        {t.home.joinTitle}
      </h2>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-galaxy-muted">
        {t.home.joinBody}
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/konto"
          className="galaxy-glow bg-white px-6 py-3 text-sm font-semibold tracking-wider text-black transition hover:bg-galaxy-pink"
        >
          {t.home.createAccount}
        </Link>
        <Link
          href="/promotorzy"
          className="border border-white/20 px-6 py-3 text-sm tracking-wider text-white transition hover:border-galaxy-magenta hover:text-galaxy-pink"
        >
          {t.home.promoterProgram}
        </Link>
      </div>
    </section>
  );
}
