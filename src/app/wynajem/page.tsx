import type { Metadata } from "next";
import { ClubFloorMap } from "@/components/ClubFloorMap";
import { VenuePageTitle } from "@/components/PageTitle";

export const metadata: Metadata = {
  title: "Klub",
  description:
    "Wynajem sali imprezowej Galaxy Music Club w Gdańsku — urodziny, firmówki i prywatne imprezy. Tkacka 9/10.",
  alternates: { canonical: "/wynajem" },
};

export default function VenueRentalPage() {
  return (
    <div className="galaxy-bg min-h-dvh px-4 pb-24 pt-20 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <VenuePageTitle />

        <section
          className="flex min-h-[420px] flex-col items-center justify-center border border-dashed border-white/20 bg-black/30 px-6 text-center"
          aria-label="Wirtualny spacer"
        >
          <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">
            Wirtualny spacer
          </p>
          <p className="mt-3 max-w-md text-sm text-galaxy-muted">
            Miejsce na wirtualny spacer po klubie.
          </p>
        </section>

        <ClubFloorMap />
      </div>
    </div>
  );
}
