import { PUBLIC_PAGE_HEROES } from "@/shared/constants/public-page-photography";
import Link from "next/link";
import { Mark, PageHero } from "@/shared/components/editorial";
import { Button } from "@/shared/components/ui/Button";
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
      image={PUBLIC_PAGE_HEROES.involved}
    >
      <Button asChild>
        <Link href="/get-involved/volunteer">Volunteer with YAD</Link>
      </Button>
      <Link
        href="#pathways"
        className="inline-flex min-h-11 items-center font-bold underline underline-offset-4"
      >
        Explore ways to help
      </Link>
    </PageHero>
  );
}
