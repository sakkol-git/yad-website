import Link from "next/link";
import { Button } from "@/shared/components/ui/Button";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { Mark, Statement } from "@/shared/components/editorial";

/** The homepage's closing call: a taped forest card with the two ways to take part. */
export function HomeCTA() {
  return (
    <section aria-labelledby="home-cta" className="bg-background px-4 pt-12 sm:px-6 lg:px-8">
      <RevealOnScroll y={36} className="relative mx-auto max-w-5xl">
        <span
          aria-hidden="true"
          className="krama absolute -top-3 left-1/2 z-10 h-7 w-32 -translate-x-1/2 -rotate-2 opacity-90 [--krama-ink:rgb(224_140_0/0.55)]"
        />
        <div className="relative overflow-hidden rounded-md bg-primary px-6 py-16 text-center text-on-primary shadow-[0_28px_60px_-28px_rgb(17_20_19/0.6)] md:px-16 md:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-secondary-fixed/15 blur-3xl"
          />
          <Statement id="home-cta" className="relative mb-6 text-on-primary lg:text-7xl">
            Invest in{" "}
            <Mark variant="scribble" accent>
              Potential
            </Mark>
          </Statement>
          <p className="relative mx-auto mb-10 max-w-2xl text-base leading-relaxed text-on-primary/90">
            Whether you choose to fund a scholarship, mentor a student, or partner with our
            initiatives, your involvement is the catalyst for lasting change.
          </p>
          <div className="relative flex flex-wrap justify-center gap-4">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/donate">Fund a Future</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary"
              asChild
            >
              <Link href="/get-involved">Get Involved</Link>
            </Button>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
