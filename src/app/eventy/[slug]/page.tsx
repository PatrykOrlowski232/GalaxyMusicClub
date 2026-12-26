import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatEventDate } from "@/data/events";
import { fetchClubEvent, fetchClubEvents } from "@/lib/events";
import { EventDetailView } from "@/components/EventDetailView";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, eventJsonLd } from "@/lib/jsonld";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await fetchClubEvent(slug);
  if (!event) {
    return { title: "Event" };
  }

  const description =
    event.description?.trim() ||
    `${event.title} — ${formatEventDate(event.date)} · Galaxy Music Club Gdańsk`;

  const images = event.graphicUrl
    ? [{ url: event.graphicUrl, alt: event.title }]
    : undefined;

  return {
    title: event.title,
    description,
    alternates: { canonical: `/eventy/${event.slug}` },
    openGraph: {
      type: "website",
      title: event.title,
      description,
      url: `/eventy/${event.slug}`,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: event.title,
      description,
      images: event.graphicUrl ? [event.graphicUrl] : undefined,
    },
  };
}

export async function generateStaticParams() {
  try {
    const events = await fetchClubEvents();
    return events.map((event) => ({ slug: event.slug }));
  } catch {
    return [];
  }
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = await fetchClubEvent(slug);
  if (!event) notFound();

  return (
    <div className="galaxy-bg min-h-dvh px-4 pb-24 pt-28 sm:px-6">
      <JsonLd data={eventJsonLd(event)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Strona główna", path: "/" },
          { name: "Wydarzenia", path: "/aktualnosci" },
          { name: event.title, path: `/eventy/${event.slug}` },
        ])}
      />
      <EventDetailView event={event} />
    </div>
  );
}
