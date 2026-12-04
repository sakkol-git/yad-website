import { PUBLIC_PAGE_HEROES } from "@/shared/constants/public-page-photography";
import { Mark, PageHero } from "@/shared/components/editorial";

export function PartnerHero() {
  return (
    <PageHero
      kicker="Corporate & Community Alliances"
      title={
        <>
          Driving change through <Mark>partnerships.</Mark>
        </>
      }
      intro="We collaborate with visionary organizations globally and locally to amplify our impact across Cambodia. Together, we are building sustainable futures for young changemakers."
      image={PUBLIC_PAGE_HEROES.partners}
    />
  );
}
