import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { CenterBlock } from "@/features/Static/centers/CenterBlock";
import {
  ProgramsGetInvolved,
  ServiceLearning,
} from "@/features/Static/programs/components/ProgramsConnection";
import { ActivityWall } from "@/features/Static/programs/detail/ProgramSpecials";
import { Kicker, Mark, PageHero, Statement, ZigzagPath } from "@/shared/components/editorial";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { CENTERS } from "@/shared/constants/centers";
import { getProgram, PROGRAM_PHOTOS } from "@/shared/constants/programs";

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
        image={{ ...PROGRAM_PHOTOS.handsInCircle, caption: "Temporary photo" }}
      >
        <nav aria-label="Centers on this page" className="w-full">
          <ul className="flex flex-wrap gap-2">
            {CENTERS.map((center) => (
              <li key={center.slug}>
                <Link
                  href={`#${center.slug}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/25 bg-surface px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[20px]!">
                    location_on
                  </span>
                  {center.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <section aria-labelledby="our-centers" className="bg-background py-24 lg:py-32">
        <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
          <Kicker>Two community centers</Kicker>
          <Statement id="our-centers">Our centers</Statement>

          <div className="mt-24 flex flex-col gap-28 lg:gap-0">
            {CENTERS.map((center, i) => (
              <Fragment key={center.slug}>
                {i > 0 && <ZigzagPath flip={i % 2 === 1} />}
                <CenterBlock center={center} flip={i % 2 === 1} />
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      <ActivityWall
        kicker="From YAD’s brochure"
        heading={
          <>
            What our community centers <Mark accent>offer.</Mark>
          </>
        }
        items={getProgram("community-education")!.offers}
        footer={
          <p className="mt-12">
            <Link
              href="/programs/community-education"
              className="inline-flex min-h-11 items-center gap-2 font-bold text-primary underline underline-offset-4"
            >
              Explore community education
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]!">
                arrow_forward
              </span>
            </Link>
          </p>
        }
      />

      <ServiceLearning kicker="How our centers connect" />

      <div className="bg-background pt-24 lg:pt-32">
        <ProgramsGetInvolved />
      </div>
    </main>
  );
}
