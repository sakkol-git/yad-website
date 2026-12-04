import Link from "next/link";
import { Kicker, KramaBand, Mark } from "@/shared/components/editorial";
import { Button } from "@/shared/components/ui/Button";
import { VisionLandscape } from "./VisionLandscape";

/**
 * Mission & vision opening: the vision as the page heading, with a drawn sunrise landscape
 * rising behind it. Server-rendered and never hidden by an entrance animation.
 */
export function VisionHero() {
  return (
    <section aria-labelledby="vision-heading" className="relative overflow-hidden bg-cream">
      <div className="container relative z-10 mx-auto max-w-container-max px-4 pt-32 sm:px-6 lg:px-8 lg:pt-40">
        <div className="max-w-4xl">
          <Kicker>Our vision</Kicker>
          <h1
            id="vision-heading"
            className="text-balance text-[2.35rem] font-extrabold leading-[1.02] tracking-tighter text-primary sm:text-6xl xl:text-[4.5rem]"
          >
            To transform and empower youth to become{" "}
            <Mark accent className="font-extrabold">
              future leaders
            </Mark>{" "}
            who drive positive change in society.
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-on-surface-variant md:text-lg">
            Everything YAD does, from dormitory housing and education to skills training and
            community service, works toward this vision.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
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

      {/* The sun rises into the empty space beside the heading on wide screens. */}
      <VisionLandscape className="-mt-6 h-[13rem] sm:h-[17rem] lg:-mt-36 lg:h-[23rem] xl:-mt-48" />
      <KramaBand tone="saffron" />
    </section>
  );
}
