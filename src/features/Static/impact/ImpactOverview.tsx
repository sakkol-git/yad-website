import { Kicker, Mark, Statement, PaperCard, JourneyPath } from "@/shared/components/editorial";
import { CambodiaImpactMap } from "@/features/Static/impact/CambodiaImpactMap/CambodiaImpactMap";
import Link from "next/link";
import { IMPACT_REPORTING } from "@/shared/constants/impact-updates";
import { CommunityUpdates } from "./CommunityUpdates";

const AREAS = [
  {
    title: "A place to learn",
    icon: "home",
    text: "Safe housing and academic resources help rural students pursue university education in Phnom Penh.",
    href: "/programs/dltc",
  },
  {
    title: "Skills for the future",
    icon: "computer",
    text: "Computer access, digital literacy and mentorship support high school students, particularly grades 10–12.",
    href: "/programs#digital-literacy",
  },
  {
    title: "Learning through service",
    icon: "groups",
    text: "Dormitory residents gain leadership experience as teaching assistants in local communities.",
    href: "/programs/community-schools",
  },
];

export function ImpactOverview() {
  const reportingReady = Boolean(IMPACT_REPORTING.period.trim() && IMPACT_REPORTING.source.trim());
  return (
    <div className="mx-auto max-w-container-max space-y-20 px-margin-mobile md:px-margin-desktop">
      <section aria-labelledby="impact-reporting">
        <Kicker>Our impact</Kicker>
        <Statement id="impact-reporting">Our work in numbers</Statement>
        {IMPACT_REPORTING.isSample && (
          <p className="mt-4 rounded-control border border-primary/30 bg-primary/5 p-4 text-primary">
            <strong>Sample data — design preview.</strong> These figures and the reporting period
            are illustrative.
          </p>
        )}
        <p className="mt-3 text-on-surface-variant">
          {reportingReady
            ? `Reporting period: ${IMPACT_REPORTING.period}`
            : "Updated figures will be published with their reporting period and source."}
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {IMPACT_REPORTING.metrics.map((metric, index) => (
            <PaperCard
              as="div"
              tone={index === 0 ? "forest" : index === 1 ? "butter" : "sky"}
              key={metric.label}
            >
              <dl>
                <dt className="text-lg">
                  {metric.label}
                  {IMPACT_REPORTING.isSample && (
                    <span className="ml-2 text-xs uppercase tracking-wide">(sample)</span>
                  )}
                </dt>
                <dd className="mt-4 text-3xl font-medium">
                  {reportingReady && metric.value ? metric.value : "To be updated"}
                </dd>
                <dd className="mt-4 text-sm leading-relaxed ">{metric.description}</dd>
              </dl>
            </PaperCard>
          ))}
        </div>
        {reportingReady && (
          <p className="mt-4 text-sm text-on-surface-variant">Source: {IMPACT_REPORTING.source}</p>
        )}
      </section>
      <CambodiaImpactMap />
      <section aria-labelledby="impact-areas">
        <Statement id="impact-areas" className="mb-10">
          How support becomes <Mark accent>opportunity</Mark>
        </Statement>
        <div className="relative">
          <JourneyPath />
          <div className="relative grid gap-8 lg:grid-cols-3">
            {AREAS.map((area, index) => (
              <PaperCard
                tone={index === 0 ? "butter" : index === 1 ? "sky" : "forest"}
                href={area.href}
                key={area.title}
              >
                <span aria-hidden="true" className="material-symbols-outlined text-3xl ">
                  {area.icon}
                </span>
                <h3 className="mt-4 text-2xl font-medium">{area.title}</h3>
                <p className="mt-3 leading-relaxed ">{area.text}</p>
                <span className="mt-5 inline-block underline underline-offset-4">
                  Explore the program
                </span>
              </PaperCard>
            ))}
          </div>
        </div>
      </section>
      <section aria-labelledby="impact-updates">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 id="impact-updates" className="text-3xl font-medium text-primary">
            From our community
          </h2>
          <Link href="/news" className="text-primary underline underline-offset-4">
            All updates
          </Link>
        </div>
        <CommunityUpdates limit={3} />
      </section>
      <section
        className="flex flex-wrap items-center justify-between gap-6 rounded-md bg-surface p-8 shadow-sm"
        aria-labelledby="impact-reports"
      >
        <div>
          <h2 id="impact-reports" className="text-2xl font-medium text-primary">
            Reports and accountability
          </h2>
          <p className="mt-3 text-on-surface-variant">Read the reports published by YAD.</p>
        </div>
        <Link href="/report" className="text-primary underline underline-offset-4">
          View reports
        </Link>
      </section>
    </div>
  );
}
