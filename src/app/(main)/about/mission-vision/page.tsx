import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { Kicker, Mark, PageHero } from "@/shared/components/editorial";
import { Button } from "@/shared/components/ui/Button";
import { MissionPillars } from "@/features/Static/about/MissionPillars";
import {
  ProgramsGetInvolved,
  ServiceLearning,
} from "@/features/Static/programs/components/ProgramsConnection";
import { PUBLIC_PAGE_HEROES } from "@/shared/constants/public-page-photography";

const DESCRIPTION =
  "YAD's vision is to transform and empower youth to become future leaders who drive positive change in society. Read our mission and how our programs carry it out.";

export const metadata: Metadata = {
  title: "Mission & Vision",
  description: DESCRIPTION,
  alternates: { canonical: "/about/mission-vision" },
  openGraph: {
    title: "Mission & Vision | YAD Cambodia",
    description: DESCRIPTION,
    url: "https://yadkh.org/about/mission-vision",
  },
};

export default function MissionVisionPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://yadkh.org" },
    { name: "About Us", url: "https://yadkh.org/about" },
    { name: "Mission & Vision", url: "https://yadkh.org/about/mission-vision" },
  ];

  return (
    <main className="overflow-x-clip">
      <BreadcrumbSchema items={breadcrumbs} />
      <PageHero
        kicker="Our vision"
        title={
          <>
            To transform and empower youth to become{" "}
            <Mark accent className="font-extrabold">
              future leaders
            </Mark>{" "}
            who drive positive change in society.
          </>
        }
        intro={
          <p>
            Everything YAD does, from dormitory housing and education to skills training and
            community service, works toward this vision.
          </p>
        }
        image={PUBLIC_PAGE_HEROES.mission}
      >
        <Button asChild>
          <Link href="/programs">Our programs</Link>
        </Button>
        <Link
          href="/about"
          className="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
        >
          Our story
        </Link>
      </PageHero>

      <MissionPillars />

      <ServiceLearning kicker="Our mission in practice" />

      <section aria-labelledby="values-link-heading" className="bg-background py-20 lg:py-28">
        <RevealOnScroll className="container mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <Kicker className="justify-center">How we act</Kicker>
          <h2
            id="values-link-heading"
            className="text-balance text-3xl font-medium leading-tight tracking-tight sm:text-4xl"
          >
            Our core values, <span className="font-extrabold text-primary">ACTIONS</span>, are the
            compass for how we work with youth, partners and communities.
          </h2>
          <Link
            href="/about#core-values"
            className="mt-8 inline-flex min-h-11 items-center gap-2 font-bold text-primary underline underline-offset-4"
          >
            Read our core values
            <span aria-hidden="true" className="material-symbols-outlined text-lg">
              arrow_forward
            </span>
          </Link>
        </RevealOnScroll>
      </section>

      <div className="pb-section-gap bg-background">
        <ProgramsGetInvolved />
      </div>
    </main>
  );
}
