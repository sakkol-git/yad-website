import Link from "next/link";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";
import {
  JourneyPath,
  Kicker,
  Mark,
  PaperCard,
  PaperChip,
  PAPER_TONES,
} from "@/shared/components/editorial";
import { cn } from "@/shared/lib/utils";

/** The three core initiatives, worded as in the brochures (docs/documents/CORE.md). */
const INITIATIVES = [
  {
    number: "01",
    icon: "apartment",
    title: "Dormitory and Youth Training Program",
    short: "DYTP",
    description:
      "Safe housing, scholarships and extensive life skills training for promising and talented university students from remote provinces.",
    audience: "University students",
    href: "/programs/dltc",
    tone: "forest",
    tilt: "left",
  },
  {
    number: "02",
    icon: "computer",
    title: "Digital Innovation & IT Literacy",
    short: "Digital",
    description:
      "Computer access, digital literacy, mentorship and life skills for high school students.",
    audience: "High school students",
    href: "/programs",
    tone: "butter",
    tilt: "right",
  },
  {
    number: "03",
    icon: "diversity_3",
    title: "Community Children & Youth Education",
    short: "Community",
    description:
      "English, computer classes, library activities, basic health education and recreation for community children and youth.",
    audience: "Community children & youth",
    href: "/programs/community-schools",
    tone: "sky",
    tilt: "slight",
  },
] as const;

/**
 * Homepage mission: one oversized statement with hand-drawn marks, the story in two short
 * paragraphs, then the three core initiatives as taped cards along a dashed path.
 * Server-rendered; the marks draw themselves with CSS scroll-driven animation where supported.
 */
export function VisionSection() {
  return (
    <section
      aria-labelledby="mission-heading"
      className="relative overflow-hidden bg-background py-24 lg:py-32"
    >
      {/* Soft background shapes echoing the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 size-72 rounded-full bg-secondary-fixed/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 size-80 rounded-full bg-tertiary-fixed/30 blur-3xl"
      />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <Kicker>Our mission</Kicker>
        </RevealOnScroll>

        <h2
          id="mission-heading"
          className="max-w-5xl text-[2.6rem] leading-[1.05] tracking-tighter text-on-surface sm:text-6xl lg:text-[5.25rem]"
        >
          Expand{" "}
          <Mark accent className="text-primary">
            educational access
          </Mark>{" "}
          and build{" "}
          <Mark variant="circle" className="font-medium text-primary">
            community leadership
          </Mark>
          .
        </h2>

        {/* Story */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-outline-variant/40 pt-10 md:grid-cols-12 md:gap-12">
          <RevealOnScroll className="md:col-span-6">
            <p className="text-lg leading-relaxed text-on-surface md:text-xl">
              Youth Advancement for Development Organization (YAD) is an independent Cambodian NGO
              providing education, housing, English language and life skills training, and work
              experience through community service.
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1} className="md:col-span-5 md:col-start-8">
            <p className="text-base leading-relaxed text-on-surface-variant">
              From teaching Life Skills and English to slum children to providing accommodation,
              Leadership Skills, and university support, our work advances the abilities and
              opportunities of Cambodia&apos;s future leaders.
            </p>
            <Link
              href="/about"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary underline-offset-4 hover:underline"
            >
              Who we are
              <span aria-hidden="true" className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
          </RevealOnScroll>
        </div>

        {/* Initiatives */}
        <div className="mt-20 lg:mt-24">
          <h3 className="mb-10 text-2xl tracking-tight text-on-surface md:text-3xl">
            Three core initiatives
          </h3>

          <div className="relative">
            <JourneyPath />
            <StaggerGroup
              y={32}
              className="relative grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6 lg:gap-10"
            >
              {INITIATIVES.map((item, i) => (
                <PaperCard
                  key={item.number}
                  tone={item.tone}
                  tilt={item.tilt}
                  tape
                  number={item.number}
                  href={item.href}
                  className={cn(i === 1 && "lg:mt-10")}
                >
                  <div className="mb-8 flex items-center justify-between gap-4">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-14 items-center justify-center rounded-full",
                        PAPER_TONES[item.tone].chip,
                      )}
                    >
                      <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                    </span>
                    <PaperChip tone={item.tone}>{item.audience}</PaperChip>
                  </div>

                  <h4 className="mb-3 text-2xl font-medium leading-tight tracking-tight">
                    {item.title}
                  </h4>
                  <p className={cn("mb-8 text-sm leading-relaxed", PAPER_TONES[item.tone].muted)}>
                    {item.description}
                  </p>

                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
                    Explore {item.short}
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-lg transition-[translate] duration-300 motion-safe:group-hover:translate-x-1"
                    >
                      arrow_forward
                    </span>
                  </span>
                </PaperCard>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
