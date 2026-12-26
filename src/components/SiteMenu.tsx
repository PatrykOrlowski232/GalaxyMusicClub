"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLocale } from "@/hooks/useLocale";

function tabActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/aktualnosci") {
    return pathname === "/aktualnosci" || pathname.startsWith("/eventy/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteMenu() {
  const { t } = useLocale();
  const pathname = usePathname();

  const tabs = [
    { href: "/", label: t.home.tabStart },
    { href: "/aktualnosci", label: t.home.tabEvents },
    { href: "/lobby", label: t.home.tabLobby },
    { href: "/konto", label: t.home.tabAccount },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/90 backdrop-blur-md">
        <div className="relative mx-auto flex h-14 items-center justify-between gap-3 px-4 md:h-16 md:px-6 lg:px-12">
          <Link
            href="/"
            className="relative z-10 shrink-0 font-[family-name:var(--font-display)] text-sm tracking-[0.32em]"
          >
            GALAXY
          </Link>
          <nav
            className="pointer-events-none absolute inset-x-0 hidden justify-center md:flex"
            aria-label={t.home.tabStart}
          >
            <div className="pointer-events-auto flex items-center gap-1">
              {tabs.map((tab) => {
                const active = tabActive(pathname, tab.href);
                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    className={`rounded-full px-3 py-1.5 text-xs tracking-wide transition ${
                      active
                        ? "bg-white text-black"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </div>
          </nav>
          <div className="relative z-10 flex shrink-0 items-center gap-2">
            <LanguageSwitcher compact />
            <Link
              href="/konto"
              className="rounded-full border border-white/15 px-3 py-1.5 text-xs tracking-wide text-white/90 transition hover:border-white/40 md:hidden"
            >
              {t.home.profile}
            </Link>
          </div>
        </div>
      </header>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
        aria-label={t.home.tabStart}
      >
        <ul className="mx-auto grid grid-cols-4">
          {tabs.map((tab) => {
            const active = tabActive(pathname, tab.href);
            return (
              <li key={tab.href}>
                <Link
                  href={tab.href}
                  className={`flex h-14 items-center justify-center text-xs tracking-wide ${
                    active ? "text-white" : "text-galaxy-muted"
                  }`}
                >
                  {tab.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
