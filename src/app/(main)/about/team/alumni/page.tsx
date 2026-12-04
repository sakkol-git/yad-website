import { PublicPhotoSection } from "@/shared/components/editorial/PublicPhotoSection";
import type { Metadata } from "next";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { Kicker, Mark, PageHero, PaperCard } from "@/shared/components/editorial";
import { AlumniTeam } from "@/features/Entities/members/components/AlumniTeam";

export const metadata: Metadata = {
  title: "Alumni Mentors | YAD Cambodia",
  description: "Meet the former residents who return to guide the next generation at YAD Cambodia.",
};

export default function AlumniTeamPage() {
  return (
    <main className="pb-section-gap bg-background">
      <PageHero
        kicker="Extended Network"
        title={
          <>
            Alumni <Mark>Mentors</Mark>.
          </>
        }
        intro={
          <p>
            Former residents who return to guide the next generation, committed to transparency,
            accountability, and sustainable impact.
          </p>
        }
      />
      <div className="container mx-auto max-w-container-max px-4 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <AlumniTeam />

        {/* Editorial Transparency Section */}
        <RevealOnScroll className="mx-auto mt-16 max-w-4xl md:mt-24">
          <PaperCard tone="butter" as="div">
            <Kicker>Commitment to Transparency</Kicker>
            <p className="text-lg leading-relaxed md:text-xl">
              Our Board of Directors meets quarterly to review programmatic impact, financial
              health, and strategic direction. We adhere to global NGO standards for financial
              reporting and operational integrity.
            </p>
          </PaperCard>
        </RevealOnScroll>
      </div>
      <PublicPhotoSection collection="alumni" />
    </main>
  );
}
