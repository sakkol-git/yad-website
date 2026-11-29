import { Mark, PageHero } from "@/shared/components/editorial";
import heroImg from "../../../../../public/assets/images/yad-7.webp";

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
      image={{ src: heroImg, alt: "Partner collaborations and community impact" }}
    />
  );
}
