"use client";

import { useLocale } from "@/hooks/useLocale";

export function EventsPageTitle() {
  const { t } = useLocale();
  return (
    <>
      <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">
        {t.events.eyebrow}
      </p>
      <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl tracking-wide">
        {t.events.title}
      </h1>
      <p className="mt-4 max-w-xl text-galaxy-muted">{t.events.intro}</p>
    </>
  );
}

export function VenuePageTitle() {
  const { t } = useLocale();
  return <h1 className="sr-only">{t.venue.title}</h1>;
}
