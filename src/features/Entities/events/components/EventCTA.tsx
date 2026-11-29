import Link from "next/link";
import { Kicker, Mark, PaperCard, Statement } from "@/shared/components/editorial";
import { Button } from "@/shared/components/ui/Button";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";

/** Keeps the existing event and membership paths together in a closing paper card. */
export function EventCTA() {
  return (
    <section className="bg-background pb-24 lg:pb-32">
      <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <PaperCard tone="forest" as="div" className="text-center [&>div]:py-12 md:[&>div]:p-16">
            <Kicker tone="light" className="justify-center">
              Get Involved
            </Kicker>
            <Statement className="text-on-primary">
              Ready to make an{" "}
              <Mark variant="scribble" accent>
                Impact?
              </Mark>
            </Statement>
            <p className="mx-auto mb-10 mt-8 max-w-2xl text-lg leading-relaxed text-on-primary/85">
              Whether you want to volunteer on the ground, lend your skills, or support our
              initiatives financially, there&apos;s a place for you in our movement.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className="h-auto min-h-14 max-w-full whitespace-normal bg-surface px-6 py-4 text-primary hover:bg-cream"
                asChild
              >
                <Link href="/get-involved">Join Our Next Event</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-auto min-h-14 max-w-full whitespace-normal border-white/60 px-6 py-4 text-white hover:bg-white hover:text-primary"
                asChild
              >
                <Link href="/about">Become a Member</Link>
              </Button>
            </div>
          </PaperCard>
        </RevealOnScroll>
      </div>
    </section>
  );
}
