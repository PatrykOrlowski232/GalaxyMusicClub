"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLocale } from "@/hooks/useLocale";
import { isGalaxyAppPath } from "@/lib/pwa";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const DISMISS_KEY = "galaxy-pwa-install-dismissed";

export function PwaInstallBanner() {
  const pathname = usePathname();
  const { t } = useLocale();
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [iosHint, setIosHint] = useState(false);

  useEffect(() => {
    if (isGalaxyAppPath(pathname)) return;
    try {
      if (localStorage.getItem(DISMISS_KEY) === "1") return;
    } catch {
      /* ignore */
    }

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    if (standalone) return;

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
      setVisible(true);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);

    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (isIos && coarsePointer) {
      setIosHint(true);
      setVisible(true);
    }

    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("pwa-banner-visible", visible && !isGalaxyAppPath(pathname));
    return () => document.body.classList.remove("pwa-banner-visible");
  }, [pathname, visible]);

  if (!visible || isGalaxyAppPath(pathname)) return null;

  async function install() {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
    setVisible(false);
  }

  function dismiss() {
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
    setVisible(false);
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/90 px-4 py-3 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm text-white">{t.pwa.installTitle}</p>
          <p className="truncate text-xs text-galaxy-muted">
            {iosHint && !deferred ? t.pwa.iosHint : t.pwa.installBody}
          </p>
        </div>
        {deferred ? (
          <button
            type="button"
            onClick={() => void install()}
            className="shrink-0 rounded-full bg-white px-3 py-2 text-xs font-semibold text-black"
          >
            {t.pwa.install}
          </button>
        ) : (
          <Link
            href="/app"
            className="shrink-0 rounded-full bg-white px-3 py-2 text-xs font-semibold text-black"
          >
            {t.pwa.openApp}
          </Link>
        )}
        <button
          type="button"
          onClick={dismiss}
          className="shrink-0 text-xs text-galaxy-muted hover:text-white"
        >
          {t.close}
        </button>
      </div>
    </div>
  );
}
