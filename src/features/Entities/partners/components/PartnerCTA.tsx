import Link from "next/link";
import { Button } from "@/shared/components/ui/Button";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { Kicker, KramaBand, Mark, PaperCard, Statement } from "@/shared/components/editorial";

export function PartnerCTA() {
  return (
    <section className="bg-background pb-24">
      <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <PaperCard tone="forest">
          <RevealOnScroll className="px-0 py-8 text-center sm:px-8 md:py-16">
            <Kicker tone="light" className="justify-center">
              Join Our Coalition
            </Kicker>
            <Statement className="text-on-primary">
              Become a <Mark>Partner.</Mark>
            </Statement>
            <p className="mx-auto mb-10 mt-8 max-w-2xl text-lg leading-relaxed text-on-primary/85">
              Are you ready to invest in the next generation of leaders? Join our coalition and help
              us scale our proven development programs across communities that need them most.
            </p>
            <Button size="lg" className="bg-surface text-primary hover:bg-surface/90" asChild>
              <Link href="/get-involved">Partner Inquiry</Link>
            </Button>
          </RevealOnScroll>
          <KramaBand className="absolute inset-x-0 bottom-0" />
        </PaperCard>
      </div>
    </section>
  );
}
