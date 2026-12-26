import type { Metadata } from "next";
import { ClubFloorMap } from "@/components/ClubFloorMap";
import { VenueHeaderVideo } from "@/components/VenueHeaderVideo";
import { VenueHireSection } from "@/components/VenueHireSection";

export const metadata: Metadata = {
  title: "Klub",
  description:
    "Wynajem sali imprezowej Galaxy Music Club w Gdańsku — urodziny, firmówki i prywatne imprezy. Tkacka 9/10.",
  alternates: { canonical: "/wynajem" },
};

export default function VenueRentalPage() {
  return (
    <div className="galaxy-bg min-h-dvh pb-24 pt-16">
      <VenueHeaderVideo />
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <ClubFloorMap />
        <VenueHireSection />
      </div>
    </div>
  );
}
