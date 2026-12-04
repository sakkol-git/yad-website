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
import { REMAINING_HOME_PHOTOS } from "@/shared/constants/program-photo-stories";
import { HOME_PHOTO_STORIES } from "@/shared/constants/program-photo-pilot";
import { PROGRAMS } from "@/shared/constants/programs";
import { cn } from "@/shared/lib/utils";

/** Homepage programs: each one a taped photo print beside its colour card, alternating sides. */
export function ProgramCards() {
  return (
    <section aria-labelledby="home-programs" className="bg-background py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end lg:mb-24">
          <div className="md:col-span-7">
            <Kicker>Three objectives and one other initiative</Kicker>
            <Statement id="home-programs">
              Our{" "}
              <Mark variant="scribble" accent className="text-primary">
                Programs
              </Mark>
            </Statement>
          </div>
        </RevealOnScroll>

        <ul className="flex flex-col gap-20 lg:gap-28">
          {PROGRAMS.map((program, i) => {
            const photos = HOME_PHOTO_STORIES[program.slug] ?? REMAINING_HOME_PHOTOS[program.slug];
            const cover = photos?.[0] ?? program.photo;
            const tone = program.tone;
            const flip = i % 2 !== 0;
            return (
              <li
                key={program.slug}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10"
              >
                <RevealOnScroll className={cn("lg:col-span-7", flip && "lg:order-last")}>
                  <PhotoPrint
                    src={cover.src}
                    alt={cover.alt}
                    ratio="aspect-[3/2]"
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    tilt={flip ? "right" : "left"}
                  />
                  {photos && (
                    <div className="mt-9 grid grid-cols-2 items-start gap-5 sm:gap-8">
                      {photos.slice(1).map((photo, index) => (
                        <PhotoPrint
                          key={photo.src.src}
                          {...photo}
                          ratio="aspect-[4/3]"
                          sizes="(min-width: 1024px) 27vw, 45vw"
                          tilt={index === 0 ? "left" : "right"}
                        />
                      ))}
                    </div>
                  )}
                </RevealOnScroll>
                <RevealOnScroll delay={0.15} className="lg:col-span-5">
                  <PaperCard
                    tone={tone}
                    tilt={flip ? "left" : "right"}
                    number={program.number}
                    className="lg:h-full lg:[&>div]:p-10 xl:[&>div]:p-12"
                  >
                    <div className="mb-5 lg:mb-8">
                      <PaperChip tone={tone}>{program.label}</PaperChip>
                    </div>
                    <h3 className="mb-4 text-3xl font-medium leading-tight tracking-tight lg:mb-6">
                      {program.title}
                    </h3>
                    <p
                      className={cn(
                        "mb-8 text-base leading-relaxed lg:mb-12",
                        PAPER_TONES[tone].muted,
                      )}
                    >
                      {program.summary}
                    </p>
                    <Link
                      href={program.href}
                      className="group/link relative z-10 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold underline decoration-2 underline-offset-4 lg:mt-auto"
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
