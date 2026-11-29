import { materialIcon } from "@/shared/constants/material-icons";
import { EventHero } from "@/features/Entities/events/components/EventHero";
import { EventGrid } from "@/features/Entities/events/components/EventGrid";
import { EventCTA } from "@/features/Entities/events/components/EventCTA";
import { Metadata } from "next";
import { getEvents } from "@/server/public-data";
import type { EventItem } from "@/features/Entities/events/types/event.types";

export const metadata: Metadata = {
  title: "Events - Youth Advancement for Development",
  description:
    "Join us in creating sustainable change across Cambodia. Discover upcoming opportunities to get involved.",
};

export default async function EventPage() {
  const dbEvents = await getEvents();

  const events: EventItem[] = dbEvents.map((row) => ({
    id: row.slug || row.id,
    title: row.name,
    date: row.date || "TBD",
    location: row.venue || "TBD",
    description: row.description || "",
    imageUrl: row.image_url || "/assets/images/yad_logo.png",
    imageAlt: row.image_url ? row.image_alt || row.name : "",
    status: row.status === "Upcoming" ? "Upcoming" : "Completed",
    actionLabel: row.action_label || "Learn More",
    actionIcon: materialIcon(row.action_icon, "arrow_forward"),
    joinUrl: row.join_url || undefined,
    donationUrl: row.donation_url || undefined,
  }));

  return (
    <>
      <main className="flex-grow w-full max-w-container-max mx-auto px-gutter py-12 md:py-24">
        <EventHero />
        <EventGrid events={events} />
      </main>
      <EventCTA />
    </>
  );
}
