import Link from "next/link";
import { KramaBand } from "@/shared/components/editorial";
import { Button } from "@/shared/components/ui/Button";
import { YadHouseScene } from "./YadHouseScene";

/**
 * Home hero: the headline beside a drawing of the YAD house at sunrise, whose windows open onto
 * real photographs of residents at home, learning and teaching. The house stands on a full-width
 * street band, so the drawing and the page share one ground line.
 * The headline and actions render without JavaScript and are never hidden by an entrance animation.
 */
export function HomeHero() {
  return (
    <section className="relative w-full overflow-hidden bg-cream pt-28 lg:pt-32">
      <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Words */}
          <div className="relative z-10 flex flex-col lg:col-span-5 lg:self-center lg:pb-16">
            <p className="mb-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <span aria-hidden="true" className="krama inline-block h-4 w-4 rounded-sm" />
              Youth Advancement for Development
            </p>

            <h1 className="mb-8 text-[2.75rem] font-extrabold leading-[0.95] tracking-tighter text-primary min-[400px]:text-[3.25rem] sm:text-[4rem] xl:text-[4.75rem]">
              Young hands,{" "}
              <span className="font-[family-name:var(--font-playfair-display)] font-medium italic tracking-tight text-on-surface">
                <span className="relative inline-block">
                  bright
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 20"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1 left-0 h-[0.22em] w-full text-secondary-fixed"
                  >
                    <path
                      className="hero-scribble"
                      pathLength={1}
                      d="M3 13 C 40 4, 80 18, 120 9 S 180 6, 197 11"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                tomorrows.
              </span>
            </h1>

            <p className="mb-10 max-w-md text-base leading-relaxed text-on-surface-variant md:text-lg">
              Safe housing, education and life skills for young people from remote provinces and
              urban slum communities, so they can build the future they imagine.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button asChild>
                <Link href="/donate">Donate</Link>
              </Button>
              <Link
                href="/programs"
                className="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
              >
                Explore our programs
              </Link>
            </div>
          </div>

          {/* The YAD house: full width on phones (cropped at the sides), beside the words on desktop */}
          <div className="-mx-4 sm:mx-0 lg:col-span-7">
            <YadHouseScene className="aspect-[5/6] sm:aspect-[9/8]" />
          </div>
        </div>
      </div>

      {/* The street the house stands on, then the krama band closing the hero */}
      <div aria-hidden="true" className="h-5 bg-primary-container sm:h-6" />
      <div aria-hidden="true" className="h-3 bg-primary" />
      <KramaBand />
    </section>
  );
}
