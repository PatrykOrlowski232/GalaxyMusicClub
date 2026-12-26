"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useMockAuth";
import { useLocale } from "@/hooks/useLocale";

type PermissionState = "unsupported" | "default" | "granted" | "denied";

function isIos() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    Boolean((navigator as Navigator & { standalone?: boolean }).standalone)
  );
}

async function showLocalNotification(title: string, body: string) {
  if ("serviceWorker" in navigator) {
    const registration = await navigator.serviceWorker.ready;
    await registration.showNotification(title, {
      body,
      icon: "/icon-192.png",
      badge: "/icon-192.png",
      data: { url: "/app/powiadomienia" },
    });
    return;
  }
  new Notification(title, { body, icon: "/icon-192.png" });
}

export function GalaxyNotifyGuide() {
  const { t } = useLocale();
  const { user } = useAuth();
  const [permission, setPermission] = useState<PermissionState>("default");
  const [iosNeedsInstall, setIosNeedsInstall] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!("Notification" in window)) {
      setPermission("unsupported");
      return;
    }
    setPermission(Notification.permission);
    setIosNeedsInstall(isIos() && !isStandalone());
  }, []);

  async function enable() {
    if (!("Notification" in window)) {
      setPermission("unsupported");
      return;
    }
    if (isIos() && !isStandalone()) {
      setIosNeedsInstall(true);
      setMessage(t.pwa.notify.needInstallIos);
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      const next = await Notification.requestPermission();
      setPermission(next);
      if (next === "granted") {
        await showLocalNotification(t.pwa.notify.testTitle, t.pwa.notify.testBody);
        setMessage(t.pwa.notify.enabled);
      } else if (next === "denied") {
        setMessage(t.pwa.notify.denied);
      }
    } finally {
      setBusy(false);
    }
  }

  async function sendTest() {
    if (permission !== "granted") return;
    setBusy(true);
    try {
      await showLocalNotification(t.pwa.notify.testTitle, t.pwa.notify.testBody);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="px-4 py-6">
      <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">{t.pwa.appLabel}</p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl tracking-wide">
        {t.pwa.notify.title}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-galaxy-muted">{t.pwa.notify.intro}</p>

      <ol className="mt-6 space-y-4">
        <li className="rounded-2xl border border-white/10 bg-[#12081c] p-4">
          <p className="text-sm font-semibold text-white">{t.pwa.notify.stepAccount}</p>
          <p className="mt-2 text-sm text-galaxy-muted">{t.pwa.notify.stepAccountBody}</p>
          {!user ? (
            <Link href="/app/konto" className="mt-3 inline-block text-sm text-galaxy-pink">
              {t.pwa.notify.goAccount}
            </Link>
          ) : null}
        </li>
        <li className="rounded-2xl border border-white/10 bg-[#12081c] p-4">
          <p className="text-sm font-semibold text-white">{t.pwa.notify.stepNewsletter}</p>
          <p className="mt-2 text-sm text-galaxy-muted">{t.pwa.notify.stepNewsletterBody}</p>
          <Link href="/app/konto" className="mt-3 inline-block text-sm text-galaxy-pink">
            {t.pwa.notify.goAccount}
          </Link>
        </li>
        <li className="rounded-2xl border border-white/10 bg-[#12081c] p-4">
          <p className="text-sm font-semibold text-white">{t.pwa.notify.stepInstall}</p>
          <p className="mt-2 text-sm text-galaxy-muted">{t.pwa.notify.stepInstallBody}</p>
        </li>
        <li className="rounded-2xl border border-white/10 bg-[#12081c] p-4">
          <p className="text-sm font-semibold text-white">{t.pwa.notify.stepEnable}</p>
          <p className="mt-2 text-sm text-galaxy-muted">{t.pwa.notify.stepEnableBody}</p>
          <ul className="mt-3 space-y-2 text-sm text-galaxy-muted">
            <li>{t.pwa.notify.stepIos}</li>
            <li>{t.pwa.notify.stepAndroid}</li>
            <li>{t.pwa.notify.stepDesktop}</li>
          </ul>
        </li>
      </ol>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          disabled={busy || permission === "unsupported" || permission === "granted"}
          onClick={() => void enable()}
          className="rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black disabled:bg-white/40"
        >
          {t.pwa.notify.enable}
        </button>
        {permission === "granted" ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => void sendTest()}
            className="rounded-full border border-white/20 px-4 py-2.5 text-sm text-white"
          >
            {t.pwa.notify.test}
          </button>
        ) : null}
      </div>

      {permission === "granted" ? (
        <p className="mt-3 text-sm text-galaxy-pink">{t.pwa.notify.enabled}</p>
      ) : null}
      {permission === "denied" ? (
        <p className="mt-3 text-sm text-rose-300">{t.pwa.notify.denied}</p>
      ) : null}
      {permission === "unsupported" ? (
        <p className="mt-3 text-sm text-rose-300">{t.pwa.notify.unsupported}</p>
      ) : null}
      {iosNeedsInstall ? (
        <p className="mt-3 text-sm text-galaxy-muted">{t.pwa.notify.needInstallIos}</p>
      ) : null}
      {message && message !== t.pwa.notify.denied && message !== t.pwa.notify.enabled ? (
        <p className="mt-3 text-sm text-galaxy-muted">{message}</p>
      ) : null}
      <p className="mt-4 text-xs text-galaxy-muted">{t.pwa.notify.disableHint}</p>
    </div>
  );
}
