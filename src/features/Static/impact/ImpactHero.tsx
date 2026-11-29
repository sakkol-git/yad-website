import { Mark, PageHero } from "@/shared/components/editorial";
import photo from "../../../../public/assets/images/yad-5.webp";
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
      image={{ src: photo, alt: "Students learning and building their future" }}
    ></PageHero>
  );
}
