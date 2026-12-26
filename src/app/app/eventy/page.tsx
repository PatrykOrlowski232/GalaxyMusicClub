import { EventsBrowse } from "@/components/EventsBrowse";
import { NewsHeaderVideo } from "@/components/NewsHeaderVideo";
import { fetchClubEvents } from "@/lib/events";

export const dynamic = "force-dynamic";

export default async function GalaxyAppEventsPage() {
  const events = await fetchClubEvents();

  return (
    <div>
      <NewsHeaderVideo />
      <div className="px-4 py-6">
        <EventsBrowse events={events} />
      </div>
    </div>
  );
}
