import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { Kicker, Mark, Statement } from "@/shared/components/editorial";
import { cn } from "@/shared/lib/utils";

/** The brochure's two figures, shown as stickers. Wording follows docs/documents/CORE.md. */
const FIGURES = [
  {
    value: "25",
    label: "first-generation university students",
    style: "bg-primary text-on-primary md:-rotate-3",
  },
  {
    value: "500+",
    label: "community children",
    style: "bg-secondary-fixed text-on-secondary-fixed md:mt-16 md:rotate-3",
  },
];

export function MeasurableImpactSection() {
  return (
    <section aria-labelledby="support-heading" className="bg-background py-24 lg:py-28">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <RevealOnScroll className="lg:col-span-6">
          <Kicker>Our reach</Kicker>
          <Statement id="support-heading" className="mb-8">
            Education and{" "}
            <Mark accent className="text-primary">
              community support
            </Mark>
          </Statement>
          <p className="max-w-xl text-lg leading-relaxed text-on-surface">
            YAD’s brochure describes housing and support for 25 first-generation university students
            and educational opportunities for more than 500 community children. These figures
            describe the brochure’s account of the programs.
          </p>
          <p className="mt-5 max-w-xl leading-relaxed text-on-surface-variant">
            Dormitory residents develop leadership skills through training and service as teaching
            assistants in local communities.
          </p>
        </RevealOnScroll>

        {/* Decorative restatement of the figures in the text above. */}
        <div
          aria-hidden="true"
          className="grid grid-cols-2 items-start gap-4 sm:gap-8 lg:col-span-5 lg:col-start-8"
        >
          {FIGURES.map((figure) => (
            <div
              key={figure.value}
              className={cn(
                "relative flex aspect-square flex-col items-center justify-center rounded-full p-4 text-center shadow-[0_18px_40px_-18px_rgb(17_20_19/0.45)]",
                figure.style,
              )}
            >
              <span className="text-5xl font-extrabold leading-none tracking-tighter sm:text-6xl">
                {figure.value}
              </span>
              <span className="mt-3 max-w-[14ch] text-xs font-bold uppercase leading-snug tracking-widest sm:text-sm">
                {figure.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
