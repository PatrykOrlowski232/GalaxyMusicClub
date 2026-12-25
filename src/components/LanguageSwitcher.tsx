"use client";

import { localeLabels, locales } from "@/data/ui-strings";
import { useLocale } from "@/hooks/useLocale";

export function LanguageSwitcher({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { locale, setLocale, t } = useLocale();

  return (
    <div
      className={`flex gap-1 border border-white/15 p-0.5 ${compact ? "" : "p-1"}`}
      role="group"
      aria-label={t.language}
    >
      {locales.map((id) => (
        <button
          key={id}
          type="button"
          onClick={() => setLocale(id)}
          className={`min-w-9 px-2 py-1 text-[10px] tracking-wider transition sm:min-w-10 sm:text-xs ${
            locale === id
              ? "bg-white text-black"
              : "text-galaxy-muted hover:text-white"
          }`}
        >
          {localeLabels[id]}
        </button>
      ))}
    </div>
  );
}
