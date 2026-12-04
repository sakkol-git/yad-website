import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";
import { Kicker } from "@/shared/components/editorial";
import { CORE_VALUES, CORE_VALUES_INTRO } from "@/shared/constants/values";
import { cn } from "@/shared/lib/utils";

// Letter tiles cycle through the paper tones and tilt alternately, like tiles laid on a table.
export const TILE_STYLES = [
  "bg-primary text-on-primary md:-rotate-3",
  "bg-secondary-fixed text-on-secondary-fixed md:rotate-2",
  "bg-tertiary-container text-on-tertiary-container md:-rotate-1",
  "bg-coral text-on-surface md:rotate-3",
] as const;

/**
 * About › Core values: the word ACTIONS spelled in tiles, then each value with the brochure's
 * description. The tile word is decoration; the list carries the content.
 */
export function CoreValues() {
  return (
    <section
      id="core-values"
      aria-labelledby="core-values-heading"
      className="relative scroll-mt-24 bg-background py-24 lg:py-32"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 grid grid-cols-1 gap-10 lg:mb-20 lg:grid-cols-12 lg:items-end">
          <RevealOnScroll className="lg:col-span-5">
            <Kicker>Our core values</Kicker>
            <h2
              id="core-values-heading"
              className="mb-6 text-[2.6rem] leading-[1.02] tracking-tighter text-on-surface sm:text-6xl"
            >
              We live by <span className="font-extrabold text-primary">ACTIONS</span>
            </h2>
            <p className="text-base leading-relaxed text-on-surface-variant">{CORE_VALUES_INTRO}</p>
          </RevealOnScroll>

          {/* The word ACTIONS in tiles */}
          <div
            aria-hidden="true"
            className="flex flex-nowrap justify-start gap-1.5 sm:gap-3 lg:col-span-7 lg:justify-end"
          >
            {CORE_VALUES.map((value, i) => (
              <span
                key={value.letter}
                className={cn(
                  "flex size-10 items-center justify-center rounded-md text-xl font-extrabold shadow-[0_12px_24px_-12px_rgb(17_20_19/0.5)] sm:size-16 sm:text-4xl lg:size-[4.5rem] lg:text-5xl",
                  TILE_STYLES[i % TILE_STYLES.length],
                )}
              >
                {value.letter}
              </span>
            ))}
          </div>
        </div>

        <StaggerGroup y={24} className="grid grid-cols-1 gap-x-10 gap-y-0 md:grid-cols-2">
          {CORE_VALUES.map((value, i) => (
            <div
              key={value.name}
              className={cn(
                "flex gap-5 border-t border-dashed border-primary/30 py-7",
                i === CORE_VALUES.length - 1 && "md:col-span-2 md:max-w-[calc(50%-1.25rem)]",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-full text-lg font-extrabold",
                  // Same colour as the letter's tile above, without the tilt.
                  TILE_STYLES[i % TILE_STYLES.length].split(" md:")[0],
                )}
              >
                {value.letter}
              </span>
              <div>
                <h3 className="mb-2 text-xl font-semibold tracking-tight text-on-surface">
                  {value.name}
                </h3>
                <p className="text-base leading-relaxed text-on-surface-variant">{value.text}</p>
              </div>
            </div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
