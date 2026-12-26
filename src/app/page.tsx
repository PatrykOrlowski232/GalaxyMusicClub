import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import {
  HomeExploreSection,
  HomeFeaturedSection,
  HomeJoinSection,
} from "@/components/HomeSections";
import { getFeaturedEvent } from "@/data/events";
import {
  allowMockFallback,
  fetchClubEvents,
  getNearestUpcomingEvent,
} from "@/lib/events";
import { SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const events = await fetchClubEvents();
  const featured =
    getNearestUpcomingEvent(events) ??
    (allowMockFallback ? getFeaturedEvent() : null);

  return (
    <>
      <Hero />
      <HomeFeaturedSection featured={featured} />
      <HomeExploreSection />
      <HomeJoinSection />
    </>
  );
}
