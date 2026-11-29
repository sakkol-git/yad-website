import Link from "next/link";
import type { EventItem } from "@/features/Entities/events/types/event.types";
import { PaperCard, PaperChip, PAPER_TONES, type PaperTone } from "@/shared/components/editorial";
import { SafeImage } from "@/shared/components/ui/SafeImage";
import { Button } from "@/shared/components/ui/Button";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";

function EventCard({
  event,
  featured = false,
  tone,
}: {
  event: EventItem;
  featured?: boolean;
  tone: PaperTone;
}) {
  return (
    <PaperCard tone={tone} className={`min-w-0 [&>div]:p-0 ${featured ? "lg:col-span-2" : ""}`}>
      <div
        className={`relative w-full overflow-hidden bg-surface-variant ${featured ? "h-64 md:h-80" : "h-48 md:h-56"}`}
      >
        <SafeImage
          src={event.imageUrl}
          alt={event.imageAlt}
          fill
          sizes={
            featured
              ? "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 66vw"
              : "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
          }
          className={
            event.imageUrl === "/assets/images/yad_logo.png" ? "object-contain p-8" : "object-cover"
          }
        />
        {(event.status === "Completed" || (event.status === "Upcoming" && featured)) && (
          <div className="absolute left-4 top-4">
            <PaperChip tone="paper">
              {event.status === "Completed" ? "Past Event" : "Upcoming"}
            </PaperChip>
          </div>
        )}
      </div>

      <div className={`flex flex-1 flex-col p-6 ${featured ? "md:p-10" : "md:p-8"}`}>
        <div
          className={`mb-6 flex flex-wrap gap-x-5 gap-y-3 border-b border-current/20 pb-6 text-sm ${PAPER_TONES[tone].muted}`}
        >
          <span className="flex min-w-0 items-start gap-2">
            <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-base">
              schedule
            </span>
            <span className="min-w-0 break-words">{event.date}</span>
          </span>
          <span className="flex min-w-0 items-start gap-2">
            <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-base">
              location_on
            </span>
            <span className="min-w-0 break-words">{event.location}</span>
          </span>
        </div>
        <h2
          className={`mb-4 break-words font-semibold leading-tight text-primary ${featured ? "text-3xl md:text-4xl" : "text-2xl"}`}
        >
          {event.title}
        </h2>
        <p
          className={`mb-8 break-words leading-relaxed ${PAPER_TONES[tone].muted} ${featured ? "text-lg line-clamp-3" : "text-base line-clamp-4"}`}
        >
          {event.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-current/30 pt-6">
          <div className="flex min-w-0 flex-wrap items-center gap-4">
            {event.joinUrl && (
              <Button
                variant={featured ? "default" : "link"}
                className={`h-auto min-h-12 max-w-full whitespace-normal py-3 ${featured ? "px-6" : "px-0"}`}
                asChild
              >
                <Link href={event.joinUrl}>
                  <span className="min-w-0 break-words">{event.actionLabel}</span>
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined ml-2 shrink-0 text-sm"
                  >
                    {event.actionIcon}
                  </span>
                </Link>
              </Button>
            )}
            {event.donationUrl && (
              <Button variant={featured ? "outline" : "ghost"} asChild>
                <Link href={event.donationUrl}>Donate</Link>
              </Button>
            )}
          </div>
          {featured && event.capacity && (
            <p className={`hidden text-sm sm:block ${PAPER_TONES[tone].muted}`}>
              Capacity: <span className="font-semibold">{event.capacity}</span>
            </p>
          )}
        </div>
      </div>
    </PaperCard>
  );
}

/** Public event tickets retain their join and donation destinations. */
export function EventGrid({ events }: { events: EventItem[] }) {
  const tones: PaperTone[] = ["butter", "sky", "paper"];

  return (
    <StaggerGroup y={28} className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {events.map((event, index) => (
        <EventCard
          key={event.id}
          event={event}
          featured={index === 0}
          tone={tones[index % tones.length]}
        />
      ))}
    </StaggerGroup>
  );
}
