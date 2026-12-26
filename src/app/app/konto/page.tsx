"use client";

import { Suspense } from "react";
import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";
import { ProfilePanel } from "@/components/ProfilePanel";
import { useMockAuth } from "@/hooks/useMockAuth";
import { useLocale } from "@/hooks/useLocale";

function AccountBody() {
  const { user, ready } = useMockAuth();
  const { t } = useLocale();

  return (
    <div className="px-4 py-6">
      <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">Konto</p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl tracking-wide">
        {user ? "Twój profil" : "Zaloguj się lub dołącz"}
      </h1>
      <Link
        href="/app/powiadomienia"
        className="mt-6 block rounded-2xl border border-white/10 bg-[#12081c] p-4"
      >
        <p className="text-xs tracking-[0.2em] text-galaxy-pink uppercase">
          {t.pwa.notify.title}
        </p>
        <p className="mt-2 text-sm text-white">{t.pwa.notify.intro}</p>
        <p className="mt-2 text-xs text-galaxy-pink">{t.pwa.notify.open} →</p>
      </Link>
      <div className="mt-8">
        {!ready ? (
          <p className="text-sm text-galaxy-muted">Ładowanie…</p>
        ) : user ? (
          <ProfilePanel />
        ) : (
          <AuthForm />
        )}
      </div>
    </div>
  );
}

export default function GalaxyAppAccountPage() {
  return (
    <Suspense fallback={<p className="px-4 py-6 text-sm text-galaxy-muted">Ładowanie…</p>}>
      <AccountBody />
    </Suspense>
  );
}
