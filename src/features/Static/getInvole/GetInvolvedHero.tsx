import Link from "next/link";
import { Mark, PageHero } from "@/shared/components/editorial";
import photo from "../../../../public/assets/images/yad-7.webp";
export function GetInvolvedHero() {
  return (
    <PageHero
      kicker="Action & engagement"
      title={
        <>
          Get involved with <Mark accent>YAD</Mark>
        </>
      }
      intro="Volunteer your time, partner with a program or help fund education and housing for young people in Cambodia."
      image={{ src: photo, alt: "Volunteers engaged in community work" }}
    >
      <Link
        href="#pathways"
        className="inline-flex min-h-11 items-center font-bold underline underline-offset-4"
      >
        Explore ways to help
      </Link>
    </PageHero>
  );
}
