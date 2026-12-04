import { PUBLIC_PAGE_HEROES } from "@/shared/constants/public-page-photography";
import { Mark, PageHero } from "@/shared/components/editorial";

/** Introduces public events with the existing community photograph. */
export function EventHero() {
  return (
    <PageHero
      kicker="Community Action"
      title={
        <>
          Our <Mark accent>Events.</Mark>
        </>
      }
      intro={
        <p>
          Join us in creating sustainable change across Cambodia. Discover upcoming opportunities to
          get involved or explore the impact of our recent community initiatives.
        </p>
      }
      image={PUBLIC_PAGE_HEROES.events}
    />
  );
}
