import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";
import { Kicker } from "./Kicker";
import { KramaBand } from "./KramaBand";
import { PhotoPrint } from "./PhotoPrint";

/**
 * The opening of an inner page: kicker, one large statement and a short introduction, beside a
 * taped photo print (or on its own). Server-rendered and never hidden by an entrance animation,
 * because it is the page's first paint.
 */
export function PageHero({
  kicker,
  title,
  intro,
  image,
  children,
}: {
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: { src: string | StaticImageData; alt: string; caption?: string };
  children?: ReactNode;
}) {
  return (
    <section className="relative w-full overflow-hidden bg-cream pb-20 pt-32 lg:pb-24 lg:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-20 size-80 rounded-full bg-secondary-fixed/25 blur-3xl"
      />
      <div className="container relative mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "grid grid-cols-1 items-center gap-14",
            image && "lg:grid-cols-12 lg:gap-12",
          )}
        >
          <div className={cn("relative z-10", image ? "lg:col-span-7" : "max-w-4xl")}>
            <Kicker>{kicker}</Kicker>
            <h1 className="text-balance text-[2.75rem] font-extrabold leading-[0.98] tracking-tighter text-primary sm:text-6xl xl:text-[5.25rem]">
              {title}
            </h1>
            {intro && (
              <div className="mt-8 max-w-xl text-base leading-relaxed text-on-surface-variant md:text-lg">
                {intro}
              </div>
            )}
            {children && <div className="mt-10 flex flex-wrap items-center gap-6">{children}</div>}
          </div>

          {image && (
            <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -left-6 bottom-10 aspect-square w-1/3 rounded-full bg-tertiary-fixed/60"
              />
              <PhotoPrint
                src={image.src}
                alt={image.alt}
                caption={image.caption}
                sizes="(min-width: 1024px) 40vw, (min-width: 448px) 448px, 100vw"
                preload
                tilt="right"
                ratio="aspect-[4/3]"
              />
            </div>
          )}
        </div>
      </div>
      <KramaBand className="absolute inset-x-0 bottom-0" />
    </section>
  );
}
