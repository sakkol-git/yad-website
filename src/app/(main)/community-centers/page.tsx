import { PublicPhotoSection } from "@/shared/components/editorial/PublicPhotoSection";
import type { Metadata } from "next";
import Link from "next/link";
import { ActivityFinder } from "@/features/Static/centers/ActivityFinder";
import { LearnTeachLoop } from "@/features/Static/centers/CenterParts";
import { CenterStreet } from "@/features/Static/centers/CenterStreet";
import { ProgramsGetInvolved } from "@/features/Static/programs/components/ProgramsConnection";
import { Kicker, Mark, PageHero, Statement } from "@/shared/components/editorial";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { CENTERS } from "@/shared/constants/centers";

const DESCRIPTION =
  "Meet YAD’s community centers, Ponlok Tompeang Center (PTC) and YLC New Center (7NG), for community children and youth.";

export const metadata: Metadata = {
  title: "Community Centers",
  description: DESCRIPTION,
  alternates: { canonical: "/community-centers" },
  openGraph: {
    title: "Community Centers | YAD Cambodia",
    description: DESCRIPTION,
    url: "https://yadkh.org/community-centers",
  },
};

export default function CommunityCentersPage() {
  return (
    <main className="overflow-x-clip pb-section-gap">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://yadkh.org" },
          { name: "Community Centers", url: "https://yadkh.org/community-centers" },
        ]}
      />
      <PageHero
        kicker="Our Work"
        title={
          <>
            Community <Mark accent>Centers</Mark>
          </>
        }
        intro="In each of the areas we serve, we provide infrastructure and programming designed to educate and protect Phnom Penh’s most vulnerable community children and youth."
      />

      <section aria-label="Our centers" className="bg-background pb-24 pt-20 lg:pb-32">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="mb-14 text-center text-sm font-semibold text-on-surface-variant">
            Two centers. Hover over a door, or press “Peek inside”.
          </p>
          <CenterStreet centers={CENTERS} />
        </div>
      </section>

      <section aria-labelledby="center-activities" className="bg-surface py-24 lg:py-32">
        <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Kicker>From YAD’s brochure</Kicker>
              <Statement id="center-activities">
                Learn, play and <Mark accent>care.</Mark>
              </Statement>
            </div>
            <p className="leading-relaxed text-on-surface-variant lg:col-span-5">
              Each of our community centers offers these activities, as described in YAD’s brochure.{" "}
              <Link
                href="/programs/community-education"
                className="font-semibold text-primary underline underline-offset-4"
              >
                Explore community education
              </Link>
            </p>
          </div>
          <ActivityFinder />
        </div>
      </section>

      <PublicPhotoSection collection="centers" />
      <LearnTeachLoop />

      <div className="bg-background pt-24 lg:pt-32">
        <ProgramsGetInvolved />
      </div>
    </main>
  );
}
