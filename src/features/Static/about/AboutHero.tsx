import { PUBLIC_PAGE_HEROES } from "@/shared/constants/public-page-photography";
import Link from "next/link";
import { Button } from "@/shared/components/ui/Button";
import { Mark, PageHero } from "@/shared/components/editorial";

export function AboutHero() {
  return (
    <PageHero
      kicker="Who we are"
      title={
        <>
          Youth Advancement for{" "}
          <Mark accent className="font-medium">
            Development
          </Mark>
        </>
      }
      intro={
        <p>
          Previously known as the Attitude Centre for Education (ACE), YAD is an independent
          Cambodian NGO dedicated to nurturing the next generation of leaders. We provide education,
          housing, training, and work experience to disadvantaged youth.
        </p>
      }
      image={PUBLIC_PAGE_HEROES.about}
    >
      <Button asChild>
        <Link href="/programs">Our programs</Link>
      </Button>
      <Link
        href="/about/mission-vision"
        className="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
      >
        Our mission &amp; vision
      </Link>
    </PageHero>
  );
}
