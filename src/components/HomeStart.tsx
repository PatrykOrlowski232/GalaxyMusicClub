"use client";

import Image from "next/image";
import Link from "next/link";
import { ClubFloorMap } from "@/components/ClubFloorMap";
import { formatEventDate, type ClubEvent } from "@/data/events";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/social";
import { useLocale } from "@/hooks/useLocale";

const tileClass =
  "overflow-hidden rounded-[16px] border border-white/10 bg-[#0b0b0d] md:rounded-[20px] lg:rounded-[24px]";

function TileLabel({
  children,
  className = "text-white/70",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={`text-[10px] tracking-[0.28em] uppercase ${className}`}>
      {children}
    </p>
  );
}

function TileImage({
  src,
  sizes,
  eager = false,
}: {
  src: string;
  sizes: string;
  eager?: boolean;
}) {
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={sizes}
      className="pointer-events-none object-cover"
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
    />
  );
}

export function HomeStart({ featured }: { featured: ClubEvent | null }) {
  const { t, locale } = useLocale();

  return (
    <div className="min-h-dvh bg-black text-white">
      <div className="mx-auto grid grid-cols-2 items-start gap-3 px-4 pt-3 pb-6 md:grid-cols-6 md:gap-4 md:px-6 md:pb-8 md:pt-4 lg:grid-cols-12 lg:gap-5 lg:px-12 lg:pt-5">
        <Link
          href="/lobby"
          className={`${tileClass} relative isolate col-span-2 block min-h-[280px] md:col-span-6 md:min-h-[360px] lg:col-span-7 lg:min-h-[440px]`}
        >
          <TileImage
            src="/home-lobby.jpg"
            sizes="(max-width: 1023px) 100vw, 58vw"
            eager
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />
          <div className="relative flex min-h-[280px] flex-col justify-end p-5 md:min-h-[360px] md:p-6 lg:min-h-[440px] lg:p-8">
            <TileLabel className="text-lobby-red-soft">{t.home.lobbyTitle}</TileLabel>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl leading-tight tracking-wide md:text-4xl lg:text-5xl">
              {t.home.lobbyLine1}
              <br />
              {t.home.lobbyLine2}
            </h1>
            <span className="mt-5 inline-flex w-fit rounded-full bg-lobby-red px-5 py-2.5 text-sm font-semibold tracking-wide text-white">
              {t.home.lobbyCta}
            </span>
          </div>
        </Link>

        <section
          className={`${tileClass} relative isolate col-span-2 min-h-[280px] md:col-span-6 md:min-h-[340px] lg:col-span-5 lg:min-h-[440px]`}
        >
          <TileLabel className="absolute top-4 left-4 z-10 text-galaxy-events">
            {t.home.nearestEvent}
          </TileLabel>
          {featured ? (
            <Link href={`/eventy/${featured.slug}`} className="block h-full">
              <div className="relative min-h-[280px] md:min-h-[340px] lg:min-h-[440px]">
                <TileImage
                  src="/home-event.jpg"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  eager
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/40" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
                <h2 className="font-[family-name:var(--font-display)] text-2xl tracking-wide lg:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-1 text-sm text-white/70">
                  {formatEventDate(featured.date, locale)} · {featured.time}
                </p>
                <span className="mt-4 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-semibold tracking-wide text-black">
                  {t.buyTicket}
                </span>
              </div>
            </Link>
          ) : (
            <div className="relative min-h-[280px] md:min-h-[340px] lg:min-h-[440px]">
              <TileImage
                src="/home-event.jpg"
                sizes="(max-width: 1023px) 100vw, 42vw"
                eager
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30" />
              <div className="relative flex min-h-[280px] flex-col justify-end p-5 pt-12 md:min-h-[340px] lg:min-h-[440px]">
                <h2 className="font-[family-name:var(--font-display)] text-2xl tracking-wide">
                  {t.home.soonTitle}
                </h2>
                <Link
                  href="/aktualnosci"
                  className="mt-4 inline-flex w-fit rounded-full border border-white/20 px-5 py-2.5 text-sm tracking-wide"
                >
                  {t.home.calendar}
                </Link>
              </div>
            </div>
          )}
        </section>

        <Link
          href="/bar"
          className={`${tileClass} relative col-span-2 flex min-h-36 flex-col justify-between overflow-hidden p-4 md:col-span-6 md:min-h-40 lg:col-span-4 lg:min-h-[280px] lg:self-stretch lg:p-5`}
        >
          <TileImage src="/home-bar.jpg" sizes="(max-width: 1023px) 100vw, 33vw" />
          <div className="pointer-events-none absolute inset-0 bg-black/45" />
          <TileLabel className="relative text-galaxy-bar">{t.home.bar}</TileLabel>
          <p className="relative font-[family-name:var(--font-display)] text-xl tracking-wide">
            {t.home.menu}
          </p>
        </Link>

        <section
          className={`${tileClass} col-span-2 p-4 md:col-span-6 md:p-5 lg:col-span-8 lg:p-6`}
        >
          <TileLabel className="text-galaxy-magenta">{t.home.discover}</TileLabel>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl tracking-wide">
            {t.home.plan}
          </h2>
          <div className="mt-4">
            <ClubFloorMap compact />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href="/wynajem"
              className="inline-flex text-sm tracking-wide text-galaxy-magenta"
            >
              {t.nav.venue} →
            </Link>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex text-sm tracking-wide text-white/70 hover:text-white"
            >
              Instagram {INSTAGRAM_HANDLE} →
            </a>
          </div>
        </section>

        <Link
          href="/wynajem"
          className={`${tileClass} relative isolate col-span-2 block min-h-36 md:col-span-3 lg:col-span-6`}
        >
          <TileImage src="/home-klub.jpg" sizes="(max-width: 767px) 100vw, 50vw" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/30" />
          <div className="relative flex min-h-36 flex-col justify-end p-5">
            <TileLabel className="text-galaxy-magenta">{t.home.venue}</TileLabel>
            <p className="mt-2 text-sm text-white/80">{t.home.exploreClub}</p>
          </div>
        </Link>

        <Link
          href="/app"
          className={`${tileClass} relative isolate col-span-2 block min-h-36 md:col-span-3 lg:col-span-6`}
        >
          <TileImage src="/home-app.jpg" sizes="(max-width: 767px) 100vw, 50vw" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/30" />
          <div className="relative flex min-h-36 flex-col justify-end p-5">
            <TileLabel className="text-galaxy-orange">{t.home.app}</TileLabel>
            <p className="mt-2 text-sm text-white/80">{t.home.exploreApp}</p>
          </div>
        </Link>

        <p className="col-span-2 px-1 pt-2 text-center text-[11px] text-white/40 md:col-span-6 lg:col-span-12">
          <Link href="/regulamin" className="hover:text-white">
            {t.nav.rules}
          </Link>
          <span className="px-2">·</span>
          <Link href="/polityka-prywatnosci" className="hover:text-white">
            Prywatność
          </Link>
        </p>
      </div>
    </div>
  );
}
