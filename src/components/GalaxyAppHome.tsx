"use client";

import Link from "next/link";
import { AppHomeHeader } from "@/components/AppHomeHeader";
import { useLocale } from "@/hooks/useLocale";

const cardClass =
  "rounded-2xl border border-galaxy-orange/25 bg-[#16100a] p-4";
const labelClass = "text-xs tracking-[0.2em] text-galaxy-orange uppercase";

export function GalaxyAppHome() {
  const { t } = useLocale();

  const functions = [
    { href: "/app/lobby", title: t.pwa.tabs.lobby, body: t.pwa.lobbyCard },
    { href: "/app/eventy", title: t.pwa.tabs.events, body: t.pwa.eventsCard },
    { href: "/app/bar", title: t.pwa.tabs.bar, body: t.pwa.barCard },
    { href: "/app/konto", title: t.pwa.tabs.account, body: t.pwa.accountCard },
  ];

  return (
    <div>
      <AppHomeHeader />
      <div className="px-4 py-6">
        <ul className="space-y-3">
          {functions.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`block ${cardClass} transition hover:border-galaxy-orange/50`}
              >
                <p className={labelClass}>{item.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-white">{item.body}</p>
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/app/powiadomienia"
          className={`mt-3 block ${cardClass} transition hover:border-galaxy-orange/50`}
        >
          <p className={labelClass}>{t.pwa.notify.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-white">{t.pwa.notify.intro}</p>
          <p className="mt-2 text-xs text-galaxy-orange">{t.pwa.notify.open} →</p>
        </Link>
      </div>
    </div>
  );
}
