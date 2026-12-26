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

function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const campusOnly = pathname === "/wsb" || pathname === "/asp";

  return (
    <>
      <AgeGate />
      <div className="flex min-h-dvh flex-col">
        {campusOnly ? null : <Header />}
        <main className="flex-1">{children}</main>
        {campusOnly ? null : <Footer />}
      </div>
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
