import Link from "next/link";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { Kicker } from "@/shared/components/editorial";
import { TILE_STYLES } from "@/features/Static/about/CoreValues";
import { CORE_VALUES } from "@/shared/constants/programs";
import { cn } from "@/shared/lib/utils";

/**
 * The ACTIONS values as one link to their full descriptions on About, so they are written in
 * one place. Each tile names its value, so the strip reads as a list, not just letters.
 */
export function ValuesStrip() {
  return (
    <section aria-labelledby="values-strip-heading" className="bg-background py-20 lg:py-28">
      <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-3xl text-center">
          <Kicker className="justify-center">How we act</Kicker>
          <h2
            id="values-strip-heading"
            className="text-balance text-3xl font-medium leading-tight tracking-tight text-on-surface sm:text-4xl"
          >
            Our core values, <span className="font-extrabold text-primary">ACTIONS</span>, are the
            compass for how we work with youth, partners and communities.
          </h2>
        </RevealOnScroll>

        <Link
          href="/about#core-values"
          className="group mx-auto mt-12 block w-fit rounded-md p-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <ul className="grid grid-cols-4 gap-x-2 gap-y-6 sm:flex sm:gap-3 lg:gap-4">
            {CORE_VALUES.map((value, i) => (
              <li key={value.letter} className="flex flex-col items-center gap-2">
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-14 items-center justify-center rounded-md text-3xl font-extrabold shadow-[0_12px_24px_-12px_rgb(17_20_19/0.5)] transition-[rotate,translate] duration-300 sm:size-16 lg:size-20 lg:text-5xl motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:rotate-0",
                    TILE_STYLES[i % TILE_STYLES.length],
                  )}
                >
                  {value.letter}
                </span>
                <span className="text-xs font-semibold text-on-surface-variant sm:text-sm">
                  {value.name}
                </span>
              </li>
            ))}
          </ul>
          <span className="mt-8 flex min-h-11 items-center justify-center gap-2 font-bold text-primary underline underline-offset-4">
            Read what each value means
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-lg transition-[translate] motion-safe:group-hover:translate-x-1"
            >
              arrow_forward
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}
