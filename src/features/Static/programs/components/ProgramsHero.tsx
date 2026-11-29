import Link from "next/link";
import { Mark, PageHero } from "@/shared/components/editorial";
import photo from "../../../../../public/assets/images/yad-2.webp";
export function ProgramsHero() {
  return (
    <PageHero
      kicker="Core initiatives"
      title={
        <>
          Systems of <Mark accent>Change.</Mark>
        </>
      }
      intro="Our core programs are not isolated efforts; they are an interconnected ecosystem designed to dismantle the specific barriers preventing Cambodian youth from reaching their absolute potential."
      image={{ src: photo, alt: "Students participating in an educational program" }}
    >
      <Link
        href="#programs-framework"
        className="inline-flex min-h-11 items-center font-bold underline underline-offset-4"
      >
        Explore The Framework
      </Link>
    </PageHero>
  );
}
