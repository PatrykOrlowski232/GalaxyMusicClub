"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { AuthProvider } from "@/hooks/useMockAuth";
import { LocaleProvider } from "@/hooks/useLocale";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AgeGate } from "@/components/AgeGate";
import { PageReadyGate } from "@/components/PageReadyGate";
import { PageViewTracker } from "@/components/PageViewTracker";
import { PwaInstallBanner } from "@/components/PwaInstallBanner";
import { PwaRegister } from "@/components/PwaRegister";
import { isGalaxyAppPath } from "@/lib/pwa";

function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const campusOnly = pathname === "/wsb" || pathname === "/asp";
  const appOnly = isGalaxyAppPath(pathname);
  const hideSiteChrome = campusOnly || appOnly;

  return (
    <>
      <AgeGate />
      <PwaRegister />
      <div className="flex min-h-dvh flex-col">
        {hideSiteChrome ? null : <Header />}
        <main className="flex-1">{children}</main>
        {hideSiteChrome ? null : <Footer />}
      </div>
      {hideSiteChrome ? null : <PwaInstallBanner />}
    </>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider>
      <AuthProvider>
        <PageReadyGate>
          <AppChrome>{children}</AppChrome>
        </PageReadyGate>
        <Suspense fallback={null}>
          <PageViewTracker />
        </Suspense>
      </AuthProvider>
    </LocaleProvider>
  );
}
