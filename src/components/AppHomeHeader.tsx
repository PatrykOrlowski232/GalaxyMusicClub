"use client";

import { useLocale } from "@/hooks/useLocale";

export function AppHomeHeader() {
  const { t } = useLocale();

  return (
    <section className="relative isolate min-h-[220px] overflow-hidden sm:min-h-[280px]">
      <h1 className="sr-only">{t.pwa.appLabel}</h1>
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/app-poster.jpg"
        disablePictureInPicture
        aria-label={t.pwa.videoLabel}
      >
        <source src="/app.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/45 to-black" />
      <div className="relative mx-auto flex min-h-[220px] max-w-lg flex-col items-center justify-center px-4 py-10 text-center sm:min-h-[280px]">
        <p className="font-[family-name:var(--font-display)] text-3xl tracking-[0.28em] sm:text-4xl">
          GALAXY
        </p>
        <p className="mt-2 text-xs tracking-[0.45em] text-galaxy-orange uppercase">
          {t.pwa.appLabel}
        </p>
        <p className="mt-4 max-w-xs text-sm text-white/85">{t.pwa.tagline}</p>
      </div>
    </section>
  );
}
