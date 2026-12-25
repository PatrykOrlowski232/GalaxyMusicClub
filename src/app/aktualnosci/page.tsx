import type { Metadata } from "next";
import { EventsBrowse } from "@/components/EventsBrowse";
import { NewsHeaderVideo } from "@/components/NewsHeaderVideo";
import { PromotionsList } from "@/components/PromotionsList";
import { fetchClubEvents } from "@/lib/events";

export const metadata: Metadata = {
  title: "Aktualności",
  description:
    "Aktualności Galaxy Music Club Gdańsk — eventy, promocje i ogłoszenia z klubu.",
  alternates: { canonical: "/aktualnosci" },
};

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const events = await fetchClubEvents();

  return (
    <div className="galaxy-bg min-h-dvh pb-24 pt-16">
      <NewsHeaderVideo />
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <PromotionsList />
        <section className="mt-16">
          <EventsBrowse events={events} />
        </section>
      </div>
    </div>
  );
}
