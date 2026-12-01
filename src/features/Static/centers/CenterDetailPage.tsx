import Link from "next/link";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { Kicker, Mark, PageHero, PaperCard, PhotoPrint } from "@/shared/components/editorial";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { CENTERS, type Center } from "@/shared/constants/centers";
import { getProgram } from "@/shared/constants/programs";
import { cn } from "@/shared/lib/utils";
import {
  ProgramsGetInvolved,
  ServiceLearning,
} from "@/features/Static/programs/components/ProgramsConnection";
import { ActivityWall } from "@/features/Static/programs/detail/ProgramSpecials";
import { TemporaryTag } from "./CenterBlock";
import { PonlokClassroom } from "./PonlokClassroom";

/** A community center's own page, laid out like a program page. */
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
      <PageHero
        kicker={center.label}
        title={
          <>
            {before}
            <Mark>{marked}</Mark>
            {after}
          </>
        }
        intro={center.summary}
        image={{ ...center.photo, caption: "Temporary photo" }}
      >
        <Link
          href="/community-centers"
          className="inline-flex min-h-11 items-center gap-2 font-bold text-primary underline underline-offset-4"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[20px]!">
            arrow_back
          </span>
          All community centers
        </Link>
      </PageHero>

      {/* About */}
      <section aria-labelledby="center-about" className="bg-background py-24 lg:py-32">
        <div className="container mx-auto grid max-w-container-max gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Kicker>About the center</Kicker>
            <h2
              id="center-about"
              className="text-balance text-3xl font-semibold leading-tight tracking-tight text-on-surface sm:text-4xl"
            >
              {center.name}
            </h2>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-on-surface-variant">
              {center.story.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <RevealOnScroll className="lg:col-span-6">
            <PaperCard tone={center.tone} tilt="slight" tape>
              <h3 className="text-2xl font-semibold">Center at a glance</h3>
              <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                {center.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className={cn(
                      "rounded-md p-4",
                      fact.value
                        ? "bg-surface text-on-surface"
                        : "border-2 border-dashed border-current",
                    )}
                  >
                    <span aria-hidden="true" className="material-symbols-outlined text-[32px]!">
                      {fact.icon}
                    </span>
                    <dt className="mt-2 text-xs font-bold uppercase tracking-widest">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium leading-snug">
                      {fact.value ?? "To be confirmed"}
                    </dd>
                  </div>
                ))}
              </dl>
            </PaperCard>
          </RevealOnScroll>
        </div>
      </section>

      {center.slug === "ponlok-tompeang" ? (
        <PonlokClassroom />
      ) : (
        <ActivityWall
          kicker="From YAD’s brochure"
          heading={
            <>
              What our community centers <Mark accent>offer.</Mark>
            </>
          }
          intro="Which of these activities the new center runs is still to be confirmed."
          items={getProgram("community-education")!.offers}
        />
      )}

      {/* Photos */}
      <section aria-labelledby="center-photos" className="bg-background py-24 lg:py-32">
        <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
          <Kicker>{center.gallery.length ? "Moments from YAD" : "Photos coming soon"}</Kicker>
          <h2 id="center-photos" className="sr-only">
            Photos
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12">
            {center.gallery.length > 0
              ? center.gallery.map((photo, i) => (
                  <RevealOnScroll
                    key={photo.alt}
                    delay={i * 0.1}
                    className={cn("relative", i === 1 && "md:mt-16")}
                  >
                    <PhotoPrint
                      src={photo.src}
                      alt={photo.alt}
                      ratio="aspect-[4/3]"
                      sizes="(min-width: 768px) 45vw, 100vw"
                      tilt={i % 2 === 0 ? "left" : "right"}
                    />
                    <TemporaryTag />
                  </RevealOnScroll>
                ))
              : [0, 1].map((i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex aspect-[4/3] flex-col items-center justify-center gap-4 rounded-md border-2 border-dashed border-primary/40 bg-surface text-center",
                      i === 0 ? "md:-rotate-2" : "md:mt-16 md:rotate-2",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[64px]! text-primary/60"
                    >
                      photo_library
                    </span>
                    <p className="font-semibold text-on-surface-variant">Photo coming soon</p>
                  </div>
                ))}
          </div>
        </div>
      </section>

      <ServiceLearning kicker="How our centers connect" />

      <div className="bg-background pt-24 lg:pt-32">
        <ProgramsGetInvolved />
      </div>

      {/* Next center */}
      <nav aria-label="Next center" className="bg-background px-4 pt-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <PaperCard tone={next.tone} href={next.href} number={next.number}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-80">
              Next center
            </span>
            <span className="mt-3 flex items-center justify-between gap-6">
              <span className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                {next.name}
              </span>
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[32px]! transition-[translate] motion-safe:group-hover:translate-x-1"
              >
                arrow_forward
              </span>
            </span>
          </PaperCard>
        </div>
      </nav>
    </main>
  );
}
