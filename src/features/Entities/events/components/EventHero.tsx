import { Mark, PageHero } from "@/shared/components/editorial";
import heroImg from "../../../../../public/assets/images/yad-7.webp";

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
      image={{ src: heroImg, alt: "Volunteers in action" }}
    />
  );
}
