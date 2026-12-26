"use client";

import { useLocale } from "@/hooks/useLocale";

export function VenueTourPlaceholder() {
  const { t } = useLocale();

  return (
    <section
      className="mt-8 flex min-h-[420px] flex-col items-center justify-center border border-dashed border-galaxy-magenta/40 bg-black/30 px-6 text-center"
      aria-label={t.venue.tourTitle}
    >
      <p className="text-xs tracking-[0.3em] text-galaxy-magenta uppercase">
        {t.venue.tourTitle}
      </p>
      <p className="mt-3 max-w-md text-sm text-galaxy-muted">{t.venue.tourBody}</p>
    </section>
  );
}
