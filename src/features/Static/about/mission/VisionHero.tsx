import Link from "next/link";
import { Kicker, KramaBand, Mark, PhotoPrint } from "@/shared/components/editorial";
import { PUBLIC_PHOTOS } from "@/shared/constants/public-photos";
import { Button } from "@/shared/components/ui/Button";
import { VisionLandscape } from "./VisionLandscape";

// Residents growing as leaders, and a resident passing it on to community children.
const HERO_PHOTOS = [PUBLIC_PHOTOS.dormitoryCelebration, PUBLIC_PHOTOS.communityDiscussion];

/**
 * Mission & vision opening: the vision as the page heading, with a drawn sunrise landscape
 * rising behind it. Server-rendered and never hidden by an entrance animation.
 */
export function VisionHero() {
  return (
    <section aria-labelledby="vision-heading" className="relative overflow-hidden bg-cream">
      <div className="container relative z-10 mx-auto max-w-container-max px-4 pt-32 sm:px-6 lg:px-8 lg:pt-40">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Kicker>Our vision</Kicker>
            <h1
              id="vision-heading"
              className="text-balance text-[2.35rem] font-extrabold leading-[1.02] tracking-tighter text-primary sm:text-6xl xl:text-[4.25rem]"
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

          {/* Two prints of real YAD days fill the space beside the vision on wide screens. */}
          <div className="relative hidden lg:col-span-5 lg:block lg:h-[30rem]">
            <PhotoPrint
              {...HERO_PHOTOS[0]}
              ratio="aspect-[4/3]"
              sizes="(min-width: 1280px) 26vw, 34vw"
              tilt="right"
              className="absolute right-0 top-0 w-[82%]"
            />
            <PhotoPrint
              {...HERO_PHOTOS[1]}
              ratio="aspect-[4/3]"
              sizes="(min-width: 1280px) 20vw, 26vw"
              tilt="left"
              className="absolute bottom-0 left-0 z-10 w-[62%]"
            />
          </div>
        </div>
      </div>

      <VisionLandscape className="-mt-6 h-[13rem] sm:h-[17rem] lg:-mt-8 lg:h-[20rem]" />
      <KramaBand tone="saffron" />
    </section>
  );
}
