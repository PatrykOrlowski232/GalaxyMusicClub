"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLocale } from "@/hooks/useLocale";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { navHrefs, type NavKey } from "@/data/ui-strings";

const navOrder: NavKey[] = ["news", "venue", "bar", "lobby", "app", "account", "rules"];

export function Header() {
  const pathname = usePathname();
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const links = navOrder.map((key) => ({
    href: navHrefs[key],
    label: t.nav[key],
  }));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-sm tracking-[0.35em] text-white"
        >
          GALAXY
        </Link>

        <nav className="hidden items-center gap-4 xl:gap-6 lg:flex">
          {links.map((link) => {
            const active =
              pathname === link.href ||
              pathname.startsWith(`${link.href}/`) ||
              (link.href === "/aktualnosci" && pathname.startsWith("/eventy/"));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide transition ${
                  active ? "text-white" : "text-galaxy-muted hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <LanguageSwitcher compact />
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher compact />
          <button
            type="button"
            className="text-sm tracking-wider text-galaxy-muted"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={t.menu}
          >
            {open ? t.close : t.menu}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/5 bg-black/95 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm tracking-wide text-galaxy-muted hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
