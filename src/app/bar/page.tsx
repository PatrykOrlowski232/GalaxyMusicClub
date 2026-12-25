import type { Metadata } from "next";
import { BarPageContent } from "@/components/BarPageContent";

export const metadata: Metadata = {
  title: "Bar",
  description:
    "Bar Galaxy Music Club Gdańsk — drinki, saldo loży i zniżka newsletterowa. Tkacka 9/10.",
  alternates: { canonical: "/bar" },
};

export default function BarPage() {
  return (
    <div className="galaxy-bg min-h-dvh pb-24 pt-16">
      <BarPageContent />
    </div>
  );
}
