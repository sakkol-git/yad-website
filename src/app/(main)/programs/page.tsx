import type { Metadata } from "next";
import { Fragment } from "react";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { ProgramsHero } from "@/features/Static/programs/components/ProgramsHero";
import { ProgramBlock } from "@/features/Static/programs/components/ProgramBlock";
import {
  CoreValues,
  ProgramsGetInvolved,
  ServiceLearning,
} from "@/features/Static/programs/components/ProgramsConnection";
import { Kicker, Statement } from "@/shared/components/editorial";
import { PROGRAMS } from "@/shared/constants/programs";

const DESCRIPTION =
  "Explore YAD's programs in Cambodia: the Dormitory and Youth Training Program, Digital Innovation & IT Literacy, Community Children & Youth Education, and Porridge & Nutrition Support.";

export const metadata: Metadata = {
  title: "Our Programs",
  description: DESCRIPTION,
  openGraph: {
    title: "Our Programs | YAD Cambodia",
    description: DESCRIPTION,
    url: "https://yadkh.org/programs",
  },
};

export default function ProgramsPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://yadkh.org" },
    { name: "Our Programs", url: "https://yadkh.org/programs" },
  ];

  return (
    <main className="overflow-x-clip pb-section-gap">
      <BreadcrumbSchema items={breadcrumbs} />
      <ProgramsHero />

      <section
        id="programs-framework"
        aria-labelledby="programs-list"
        className="scroll-mt-24 bg-background py-24 lg:py-32"
      >
        <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
          <Kicker>Three objectives and one other initiative</Kicker>
          <Statement id="programs-list">Our programs</Statement>

          <div className="mt-24 flex flex-col gap-28 lg:gap-0">
            {PROGRAMS.map((program, i) => (
              <Fragment key={program.slug}>
                {i > 0 && <BlockPath flip={i % 2 === 1} />}
                <ProgramBlock program={program} flip={i % 2 === 1} />
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      <ServiceLearning />
      <CoreValues />
      <ProgramsGetInvolved />
    </main>
  );
}

/** A dashed, hand-drawn path from one block's photo to the next, which sits on the other side. */
function BlockPath({ flip }: { flip: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 160"
      preserveAspectRatio="none"
      className="my-6 hidden h-40 w-full text-primary/30 lg:block"
    >
      <path
        d={flip ? "M300 4 C 300 120, 900 40, 900 156" : "M900 4 C 900 120, 300 40, 300 156"}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="2 12"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
