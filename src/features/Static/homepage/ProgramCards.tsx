import Link from "next/link";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import {
  Kicker,
  Mark,
  PaperCard,
  PaperChip,
  PAPER_TONES,
  PhotoPrint,
  Statement,
} from "@/shared/components/editorial";
import { PROGRAMS } from "@/shared/constants/homepage";
import { cn } from "@/shared/lib/utils";

const ROW_TONES = ["forest", "butter", "sky", "paper"] as const;

/** Homepage programs: each one a taped photo print beside its colour card, alternating sides. */
export function ProgramCards() {
  return (
    <section aria-labelledby="home-programs" className="bg-background py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end lg:mb-24">
          <div className="md:col-span-7">
            <Kicker>Strategic interventions</Kicker>
            <Statement id="home-programs">
              Three Pillars of{" "}
              <Mark variant="scribble" accent className="text-primary">
                Lasting Change
              </Mark>
              .
            </Statement>
          </div>
          <p className="text-base leading-relaxed text-on-surface-variant md:col-span-4 md:col-start-9">
            Each program is meticulously designed to dismantle a specific systemic barrier
            preventing Cambodia&apos;s youth from reaching their absolute potential.
          </p>
        </RevealOnScroll>

        <ul className="flex flex-col gap-20 lg:gap-28">
          {PROGRAMS.map((program, i) => {
            const tone = ROW_TONES[i % ROW_TONES.length];
            const flip = i % 2 !== 0;
            return (
              <li
                key={program.id}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
              >
                <RevealOnScroll className={cn("lg:col-span-7", flip && "lg:order-last")}>
                  <PhotoPrint
                    src={program.imageSrc}
                    alt={program.imageAlt}
                    ratio="aspect-[3/2]"
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    tilt={flip ? "right" : "left"}
                  />
                </RevealOnScroll>
                <RevealOnScroll delay={0.15} className="lg:col-span-5">
                  <PaperCard tone={tone} tilt={flip ? "left" : "right"} number={program.index}>
                    <div className="mb-5">
                      <PaperChip tone={tone}>
                        {program.index ? `Program ${program.index}` : "Additional initiative"}
                      </PaperChip>
                    </div>
                    <h3 className="mb-4 text-3xl font-medium leading-tight tracking-tight">
                      {program.title}
                    </h3>
                    <p className={cn("mb-8 text-base leading-relaxed", PAPER_TONES[tone].muted)}>
                      {program.description}
                    </p>
                    <Link
                      href={program.href}
                      className="group/link relative z-10 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold underline decoration-2 underline-offset-4"
                    >
                      Explore {program.title}
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined text-lg transition-[translate] motion-safe:group-hover/link:translate-x-1"
                      >
                        arrow_right_alt
                      </span>
                    </Link>
                  </PaperCard>
                </RevealOnScroll>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
