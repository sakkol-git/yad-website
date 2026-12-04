import { PUBLIC_PAGE_HEROES } from "@/shared/constants/public-page-photography";
import { Mark, PageHero } from "@/shared/components/editorial";
export function ImpactHero() {
  return (
    <PageHero
      kicker="Community impact"
      title={
        <>
          Education. Opportunity. <Mark accent>Community.</Mark>
        </>
      }
      intro="Explore how housing, education and community service help young people develop their skills and support others."
      image={PUBLIC_PAGE_HEROES.impact}
    ></PageHero>
  );
}
