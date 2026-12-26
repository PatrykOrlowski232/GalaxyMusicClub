"use client";

import { useLocale } from "@/hooks/useLocale";

export function VenueHeaderVideo() {
  const { t } = useLocale();

  return (
    <section className="relative isolate min-h-[220px] overflow-hidden sm:min-h-[280px]">
      <h1 className="sr-only">{t.venue.title}</h1>
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/klub-poster.jpg"
        disablePictureInPicture
        aria-label={t.venue.videoLabel}
      >
        <source src="/klub.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/72 to-black" />
      <div className="relative mx-auto flex min-h-[220px] max-w-lg flex-col items-center justify-center px-4 py-10 text-center sm:min-h-[280px]">
        <p className="text-xs tracking-[0.45em] text-galaxy-magenta uppercase">
          {t.venue.title}
        </p>
        <p className="mt-4 max-w-xs text-sm text-white/85">{t.venue.tagline}</p>
      </div>
    </section>
  );
}
