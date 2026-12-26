import type { Metadata } from "next";
import { GalaxyAppShell } from "@/components/GalaxyAppShell";

export const metadata: Metadata = {
  title: "Aplikacja",
  description:
    "Aplikacja Galaxy Music Club — lobby, eventy, bar i konto gościa.",
  robots: { index: false, follow: false },
};

export default function GalaxyAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <GalaxyAppShell>{children}</GalaxyAppShell>;
}
