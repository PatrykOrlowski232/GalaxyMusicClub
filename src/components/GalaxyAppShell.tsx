"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeLabels, locales } from "@/data/ui-strings";
import { useLocale } from "@/hooks/useLocale";

const tabs = [
  { href: "/app", key: "home" as const, accent: "bg-galaxy-orange" },
  { href: "/app/lobby", key: "lobby" as const, accent: "bg-lobby-red" },
  { href: "/app/eventy", key: "events" as const, accent: "bg-galaxy-events" },
  { href: "/app/bar", key: "bar" as const, accent: "bg-galaxy-bar" },
  { href: "/app/konto", key: "account" as const, accent: "bg-galaxy-pink" },
];

export function GalaxyAppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t, locale, setLocale } = useLocale();

  return (
    <div className="flex min-h-dvh bg-black text-white">
      <aside className="sticky top-0 flex h-dvh w-[7.25rem] shrink-0 flex-col border-r border-white/10 bg-black/95 px-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] sm:w-44 sm:px-3">
        <Link
          href="/app"
          className="px-2 font-[family-name:var(--font-display)] text-[10px] tracking-[0.28em] sm:text-xs sm:tracking-[0.32em]"
        >
          GALAXY
        </Link>
        <p
          className={`mt-1 px-2 text-[9px] tracking-[0.22em] uppercase sm:text-[10px] ${
            pathname === "/app" ? "text-galaxy-orange" : "text-galaxy-muted"
          }`}
        >
          {t.pwa.appLabel}
        </p>

        <nav className="mt-6 flex-1" aria-label={t.pwa.appLabel}>
          <ul className="flex flex-col gap-1">
            {tabs.map((tab) => {
              const active =
                tab.href === "/app"
                  ? pathname === "/app"
                  : pathname === tab.href || pathname.startsWith(`${tab.href}/`);
              return (
                <li key={tab.href}>
                  <Link
                    href={tab.href}
                    className={`flex items-center gap-2 rounded-xl px-2 py-2.5 text-[11px] tracking-wide transition sm:text-sm ${
                      active
                        ? "bg-white/10 text-white"
                        : "text-galaxy-muted hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span
                      className={`h-4 w-0.5 rounded-full ${
                        active ? tab.accent : "bg-transparent"
                      }`}
                    />
                    <span className="whitespace-nowrap">{t.pwa.tabs[tab.key]}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div
          className="mt-3 grid grid-cols-3 gap-1"
          role="group"
          aria-label={t.language}
        >
          {locales.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setLocale(id)}
              className={`rounded-md py-1.5 text-center text-[10px] tracking-wider transition ${
                locale === id
                  ? "bg-white text-black"
                  : "text-galaxy-muted hover:bg-white/5 hover:text-white"
              }`}
            >
              {localeLabels[id]}
            </button>
          ))}
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="mx-auto w-full max-w-lg pb-8">{children}</div>
      </div>
    </div>
  );
}
