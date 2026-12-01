import Link from "next/link";
import { Kicker, KramaBand, Mark, Statement } from "@/shared/components/editorial";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { CENTERS, type Center } from "@/shared/constants/centers";
import { cn } from "@/shared/lib/utils";
import { ProgramsGetInvolved } from "@/features/Static/programs/components/ProgramsConnection";
import { ActivityFinder } from "./ActivityFinder";
import { CenterDoor } from "./CenterDoor";
import { CenterIdCard, LearnTeachLoop, PhotoLine } from "./CenterParts";
import { PonlokClassroom } from "./PonlokClassroom";

/** A community center's own page: the building, its ID card, what happens inside and photos. */
export function CenterDetailPage({ center }: { center: Center }) {
  const index = CENTERS.indexOf(center);
  const next = CENTERS[(index + 1) % CENTERS.length];
  const [before, marked, after] = center.nameParts;

  return (
    <main className="overflow-x-clip pb-section-gap">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://yadkh.org" },
          { name: "Community Centers", url: "https://yadkh.org/community-centers" },
          { name: center.name, url: `https://yadkh.org${center.href}` },
        ]}
      />

      {/* Opening: words beside the building */}
      <section className="relative overflow-hidden bg-cream pb-20 pt-32 lg:pb-24 lg:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-20 size-96 rounded-full bg-secondary-fixed/25 blur-3xl"
        />
        <div className="container relative mx-auto grid max-w-container-max items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Kicker>{center.label}</Kicker>
            <h1 className="text-balance text-[2.75rem] font-extrabold leading-[0.98] tracking-tighter text-primary sm:text-6xl xl:text-[5rem]">
              {before}
              <Mark>{marked}</Mark>
              {after}
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-on-surface-variant md:text-lg">
              {center.summary}
            </p>
            <Link
              href="/community-centers"
              className="mt-10 inline-flex min-h-11 items-center gap-2 font-bold text-primary underline underline-offset-4"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]!">
                arrow_back
              </span>
              All community centers
            </Link>
          </div>
          <div className="lg:col-span-5">
            <CenterDoor center={center} preload sizes="(min-width: 1024px) 240px, 60vw" />
          </div>
        </div>
        <KramaBand className="absolute inset-x-0 bottom-0" />
      </section>

      {/* ID card */}
      <section aria-labelledby="center-card" className="bg-background py-24 lg:py-32">
        <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <Kicker className="justify-center">About the center</Kicker>
            <Statement id="center-card">
              Center at a <Mark accent>glance.</Mark>
            </Statement>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-on-surface-variant">
              {center.story.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <CenterIdCard center={center} />
        </div>
      </section>

      {center.slug === "ponlok-tompeang" ? (
        <PonlokClassroom />
      ) : (
        <section aria-labelledby="center-activities" className="bg-surface py-24 lg:py-32">
          <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <Kicker>From YAD’s brochure</Kicker>
              <Statement id="center-activities">
                What our centers <Mark accent>offer.</Mark>
              </Statement>
              <p className="mt-6 text-lg leading-relaxed text-on-surface-variant">
                These are the activities YAD’s community centers offer. Which of them run at the new
                center is still to be confirmed.
              </p>
            </div>
            <ActivityFinder />
          </div>
        </section>
      )}

      <PhotoLine photos={center.gallery} />

      <LearnTeachLoop />

      <div className="bg-background pt-24 lg:pt-32">
        <ProgramsGetInvolved />
      </div>

      {/* Next center */}
      <nav aria-label="Next center" className="bg-background px-4 pt-20 sm:px-6 lg:px-8">
        <Link
          href={next.href}
          className={cn(
            "group mx-auto flex max-w-3xl items-center gap-5 rounded-full p-3 pr-8 shadow-[0_18px_36px_-22px_rgb(17_20_19/0.6)] transition-[translate] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 motion-safe:hover:-translate-y-1",
            next.tone === "forest"
              ? "bg-primary text-on-primary"
              : "bg-secondary-container text-on-secondary-container",
          )}
        >
          <span
            aria-hidden="true"
            className="flex size-16 shrink-0 items-center justify-center rounded-full bg-surface text-primary"
          >
            <span className="material-symbols-outlined text-[36px]!">door_open</span>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] opacity-80">
              Next center
            </span>
            <span className="block text-xl font-semibold leading-tight sm:text-2xl">
              {next.name}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-[32px]! transition-[translate] motion-safe:group-hover:translate-x-1"
          >
            arrow_forward
          </span>
        </Link>
      </nav>
    </main>
  );
}
