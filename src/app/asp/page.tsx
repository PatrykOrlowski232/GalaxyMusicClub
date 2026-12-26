import type { Metadata } from "next";
import { CampusPosterScanner } from "@/components/CampusPosterScanner";

export const metadata: Metadata = {
  title: "ASP",
  description: "Zeskanuj plakat z kodem ASP.",
  robots: { index: false, follow: false },
};

export default function AspPage() {
  return (
    <div className="galaxy-bg min-h-dvh">
      <CampusPosterScanner campus="asp" />
    </div>
  );
}
