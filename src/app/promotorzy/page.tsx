import type { Metadata } from "next";
import { PromoterDashboard } from "@/components/PromoterDashboard";
import { PromoterRanking } from "@/components/PromoterRanking";
import { PromotersIntro } from "@/components/PromotersIntro";
import { getPromoterCommissionPercent } from "@/lib/promoter";

export const metadata: Metadata = {
  title: "Promotorzy",
  description:
    "Program promotorski Galaxy Music Club — własny link i QR, sprzedaż biletów oraz prowizja na portfel.",
  alternates: { canonical: "/promotorzy" },
};

export default function PromotersPage() {
  const pct = getPromoterCommissionPercent();

  return (
    <div className="galaxy-bg min-h-dvh px-4 pb-24 pt-28 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <PromotersIntro commissionPercent={pct} />

        <div className="mt-16">
          <PromoterRanking />
        </div>

        <div className="mt-20">
          <PromoterDashboard />
        </div>
      </div>
    </div>
  );
}
