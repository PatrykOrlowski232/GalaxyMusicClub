"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  barCategories,
  barMenu,
  type BarCategoryId,
  type BarMenuItem,
} from "@/data/bar-menu";
import { useLocale } from "@/hooks/useLocale";
import { BarOrderPanel } from "@/components/BarOrderPanel";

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

export function BarPageContent({ enableOrdering = false }: { enableOrdering?: boolean }) {
  const { t } = useLocale();
  const [category, setCategory] = useState<BarCategoryId>("drinks");
  const [cart, setCart] = useState<Record<string, number>>({});
  const items = barMenu[category];
  const featured = items.filter((item) => item.image);

  function addToCart(id: string) {
    setCart((current) => ({ ...current, [id]: Math.min(20, (current[id] ?? 0) + 1) }));
  }

  function changeQty(id: string, quantity: number) {
    setCart((current) => {
      const next = { ...current };
      if (quantity <= 0) delete next[id];
      else next[id] = Math.min(20, quantity);
      return next;
    });
  }

  return (
    <>
      <h1 className="sr-only">{t.bar.title}</h1>
      <section className="relative isolate min-h-[220px] overflow-hidden sm:min-h-[280px]">
        <video
          className="absolute inset-0 h-full w-full object-cover"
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
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/45 to-black" />
        <div className="relative mx-auto flex min-h-[220px] max-w-lg flex-col items-center justify-center px-4 py-10 text-center sm:min-h-[280px]">
          <p className="font-[family-name:var(--font-display)] text-3xl tracking-[0.28em] sm:text-4xl">
            GALAXY
          </p>
          <p className="mt-2 text-xs tracking-[0.45em] text-[#3ee0d0]">BAR</p>
          <p className="mt-4 max-w-xs text-sm text-white/85">{t.bar.tagline}</p>
        </div>
      </section>

      <div className="relative px-4 sm:px-6">
        <section className="mx-auto max-w-[780px] scroll-mt-20 overflow-hidden rounded-[28px] bg-[#05070c] px-3 pb-6 pt-7 shadow-[0_0_0_1px_rgba(255,255,255,0.06)] sm:px-7">
          <h2 className="text-center font-[family-name:var(--font-display)] text-4xl tracking-[0.28em] text-[#3ee0d0] uppercase">
            {t.bar.menuTitle}
          </h2>

          <div className="mt-4 flex flex-wrap justify-center gap-1.5 sm:gap-2">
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
                  <h3 className="mt-2 text-center text-sm leading-snug text-white sm:text-base">{item.name}</h3>
                  <p className="text-center text-base text-[#3ee0d0]">{item.price}</p>
                </article>
              ))}
            </div>
          ) : null}

          <ul className="mt-5">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-2 border-t border-white/10 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
              >
                <span className="min-w-0 break-words text-[17px] text-white">{item.name}</span>
                <span className="flex shrink-0 items-center justify-between gap-3 text-base sm:justify-end">
                  {item.detail ? <span className="text-white/45">{item.detail}</span> : null}
                  <span className="min-w-12 text-right text-[#3ee0d0]">{item.price}</span>
                  {enableOrdering ? (
                    <button
                      type="button"
                      onClick={() => addToCart(item.id)}
                      className="rounded-full bg-[#1a1d24] px-2.5 py-1 text-xs text-white/80 hover:text-white"
                    >
                      {t.bar.add}
                    </button>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
          {enableOrdering ? (
            <BarOrderPanel cart={cart} onAdd={addToCart} onChangeQty={changeQty} />
          ) : (
            <div className="mt-6 border-t border-white/10 pt-5 text-center">
              <p className="text-sm text-white/70">{t.bar.orderPublic}</p>
              <Link
                href="/app/bar"
                className="mt-3 inline-block rounded-full bg-[#3ee0d0] px-4 py-2 text-sm font-semibold text-black"
              >
                {t.bar.orderPublicCta}
              </Link>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
