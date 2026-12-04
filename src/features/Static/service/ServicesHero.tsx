import { PUBLIC_PAGE_HEROES } from "@/shared/constants/public-page-photography";
import { Button } from "@/shared/components/ui/Button";
import { Mark, PageHero } from "@/shared/components/editorial";

export function ServicesHero() {
  return (
    <PageHero
      kicker="Social Enterprise"
      title={
        <>
          Our <Mark accent>Services</Mark>
        </>
      }
      intro="Stay at the YAD Homestay in Phnom Penh. Explore room options, share Khmer meals and request your preferred dates."
      image={PUBLIC_PAGE_HEROES.services}
    >
      <Button size="lg" asChild>
        <a href="#booking-section">Request a stay</a>
      </Button>
      <Button variant="outline" size="lg" asChild>
        <a href="#homestay">Explore the homestay</a>
      </Button>
    </PageHero>
  );
}
