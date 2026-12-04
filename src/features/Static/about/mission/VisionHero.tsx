import Link from "next/link";
import { Kicker, KramaBand, Mark } from "@/shared/components/editorial";
import { Button } from "@/shared/components/ui/Button";
import { VisionLandscape } from "./VisionLandscape";

/**
 * Mission & vision opening: the vision across the full width in three lines on desktop, with the
 * drawn sunrise landscape below it. On desktop the section fills the first screen, so the
 * landscape is visible on arrival. Server-rendered and never hidden by an entrance animation.
 */
export function VisionHero() {
  return (
    <section
      aria-labelledby="vision-heading"
      className="relative flex flex-col overflow-hidden bg-cream lg:min-h-svh"
    >
      <div className="container relative z-10 mx-auto max-w-container-max px-4 pt-28 sm:px-6 lg:px-8">
        <Kicker>Our vision</Kicker>
        <h1
          id="vision-heading"
          className="max-w-[24ch] text-balance text-[2.25rem] font-extrabold leading-[1.04] tracking-tighter text-primary sm:text-5xl lg:max-w-[34ch] lg:text-[3.25rem] xl:text-[3.75rem]"
        >
          To transform and empower youth to become{" "}
          <Mark accent className="font-extrabold">
            future leaders
          </Mark>{" "}
          who drive positive change in society.
        </h1>
        <div className="mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-center lg:gap-10">
          <p className="max-w-xl text-base leading-relaxed text-on-surface-variant md:text-lg">
            Everything YAD does, from dormitory housing and education to skills training and
            community service, works toward this vision.
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-6">
            <Button asChild>
              <a href="#mission-heading">Read our mission</a>
            </Button>
            <Link
              href="/about"
              className="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
            >
              Our story
            </Link>
          </div>
        </div>
      </div>

      {/* mt-auto keeps the landscape at the bottom of the first screen on tall desktops. */}
      <VisionLandscape className="mt-2 h-[13rem] sm:h-[17rem] lg:mt-auto lg:h-[min(20rem,38svh)]" />
      <KramaBand tone="saffron" />
    </section>
  );
}
