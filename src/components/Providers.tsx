"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { AuthProvider } from "@/hooks/useMockAuth";
import { LocaleProvider } from "@/hooks/useLocale";
import { Footer } from "@/components/Footer";
import { SiteMenu } from "@/components/SiteMenu";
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
  const homeOnly = pathname === "/";
  const eventsOnly =
    pathname === "/aktualnosci" || pathname.startsWith("/eventy/");
  const hideSiteChrome = campusOnly || appOnly;
  const showMenu = !hideSiteChrome;

  return (
    <>
      <AgeGate />
      <PwaRegister />
      <div
        className={`flex min-h-dvh flex-col ${
          showMenu ? "pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0" : ""
        }`}
      >
        {showMenu ? <SiteMenu /> : null}
        <main className="flex-1">{children}</main>
        {hideSiteChrome || homeOnly || eventsOnly ? null : <Footer />}
      </div>
      {hideSiteChrome || homeOnly ? null : <PwaInstallBanner />}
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
