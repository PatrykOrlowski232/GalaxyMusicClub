"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  barCategories,
  barMenu,
  type BarCategoryId,
  type BarMenuItem,
} from "@/data/bar-menu";
import { useLocale } from "@/hooks/useLocale";

const SAVED_KEY = "galaxy-saved-drinks";

function MenuActions({ item }: { item: BarMenuItem }) {
  const { t } = useLocale();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      const list = raw ? (JSON.parse(raw) as string[]) : [];
      setSaved(list.includes(item.id));
    } catch {
      setSaved(false);
    }
  }, [item.id]);

  async function share() {
    const url = `${window.location.origin}/bar`;
    try {
      if (navigator.share) {
        await navigator.share({ title: item.name, text: `${item.name} · ${item.price}`, url });
        return;
      }
      await navigator.clipboard.writeText(`${item.name} · ${item.price}`);
    } catch {
      // Udostępnianie anulowane.
    }
  }

  function toggleSave() {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      const list = raw ? (JSON.parse(raw) as string[]) : [];
      const next = list.includes(item.id)
        ? list.filter((id) => id !== item.id)
        : [...list, item.id];
      localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      setSaved(next.includes(item.id));
    } catch {
      setSaved((value) => !value);
    }
  }

  return (
    <div className="absolute top-2 right-2 z-[1] flex gap-1.5">
      <button
        type="button"
        onClick={() => void share()}
        aria-label={t.bar.share}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 16V5" />
          <path d="m8 8 4-4 4 4" />
          <path d="M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
        </svg>
      </button>
      <button
        type="button"
        onClick={toggleSave}
        aria-label={saved ? t.bar.saved : t.bar.save}
        aria-pressed={saved}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8">
          <path d="M7 4h10v16l-5-3-5 3V4z" />
        </svg>
      </button>
    </div>
  );
}

export function BarPageContent() {
  const { t } = useLocale();
  const [category, setCategory] = useState<BarCategoryId>("drinks");
  const items = barMenu[category];
  const featured = items.filter((item) => item.image);

  return (
    <>
      <h1 className="sr-only">{t.bar.title}</h1>
      <video
        className="block aspect-video h-auto w-full bg-black object-fill [mask-image:linear-gradient(to_bottom,black_62%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,black_62%,transparent)]"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-label={t.bar.videoLabel}
      >
        <source src="/bar-v3.mp4" type="video/mp4" />
      </video>

      <div className="relative -mt-24 px-4 sm:-mt-32 sm:px-6">
        <section className="mx-auto max-w-[780px] scroll-mt-20 overflow-hidden rounded-[28px] bg-[#05070c] px-3 pb-6 pt-7 shadow-[0_0_0_1px_rgba(255,255,255,0.06)] sm:px-7">
          <h2 className="text-center font-[family-name:var(--font-display)] text-4xl tracking-[0.28em] text-[#3ee0d0] uppercase">
            {t.bar.menuTitle}
          </h2>

          <div className="mt-4 flex justify-start gap-1.5 overflow-x-auto pb-1 sm:justify-center sm:gap-2">
            {barCategories.map((id) => {
              const active = category === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCategory(id)}
                  className={[
                    "shrink-0 rounded-full px-2.5 py-1 text-xs transition sm:px-3.5 sm:py-1.5 sm:text-sm",
                    active
                      ? "bg-white text-black"
                      : "bg-[#1a1d24] text-white/80 hover:text-white",
                  ].join(" ")}
                >
                  {t.bar[id]}
                </button>
              );
            })}
          </div>

          {featured.length > 0 ? (
            <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
              {featured.map((item) => (
                <article key={item.id} className="min-w-0">
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-black">
                    <Image
                      src={item.image!}
                      alt={item.name}
                      fill
                      sizes="240px"
                      className="object-cover"
                    />
                    <MenuActions item={item} />
                  </div>
                  <h3 className="mt-2 truncate text-center text-base text-white">{item.name}</h3>
                  <p className="text-center text-base text-[#3ee0d0]">{item.price}</p>
                </article>
              ))}
            </div>
          ) : null}

          <ul className="mt-5">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex items-baseline justify-between gap-3 border-t border-white/10 py-4"
              >
                <span className="min-w-0 text-[17px] text-white">{item.name}</span>
                <span className="flex shrink-0 items-baseline gap-3 text-base">
                  {item.detail ? <span className="text-white/45">{item.detail}</span> : null}
                  <span className="min-w-12 text-right text-[#3ee0d0]">{item.price}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
