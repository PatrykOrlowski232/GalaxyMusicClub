"use client";

import { useState } from "react";
import { activePromotions } from "@/lib/promotions";
import { useLocale } from "@/hooks/useLocale";

export function PromotionsList() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);

  return (
    <section className="mt-6 border-y border-white/10">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="promocje-lista"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span>
          <span className="block text-xs tracking-[0.3em] text-galaxy-pink uppercase">
            {t.promos.eyebrow}
          </span>
          <span className="mt-2 block font-[family-name:var(--font-display)] text-3xl tracking-wide text-white">
            {t.promos.title}
          </span>
          <span className="mt-2 block text-sm text-galaxy-muted">
            {open ? t.promos.hide : t.promos.show}
          </span>
        </span>
        <span
          aria-hidden="true"
          className={`text-2xl text-galaxy-pink transition ${open ? "rotate-180" : ""}`}
        >
          ▾
        </span>
      </button>

      {open ? (
        <div id="promocje-lista" className="pb-4">
          <p className="max-w-xl text-sm text-galaxy-muted">{t.promos.intro}</p>
          <div className="mt-4 divide-y divide-white/10">
            {activePromotions().map((promo) => {
              const copy = t.promos.items[promo.id] ?? {
                title: promo.title,
                description: promo.description,
                badge: promo.badge,
              };
              return (
                <article key={promo.id} className="py-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-[family-name:var(--font-display)] text-2xl tracking-wide">
                      {copy.title}
                    </h3>
                    <span className="border border-galaxy-magenta/40 px-2 py-0.5 text-xs tracking-wider text-galaxy-pink uppercase">
                      {copy.badge}
                    </span>
                  </div>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-galaxy-muted">
                    {copy.description}
                    {promo.linkHref && promo.linkLabel ? (
                      <>
                        {" "}
                        <a
                          href={promo.linkHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-galaxy-pink underline decoration-galaxy-magenta/50 underline-offset-4 transition hover:text-white"
                        >
                          {promo.linkLabel}
                        </a>
                      </>
                    ) : null}
                  </p>
                  <p className="mt-4 text-xs tracking-wider text-galaxy-muted uppercase">
                    {t.validUntil} {promo.validUntil}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      ) : null}
    </section>
  );
}
