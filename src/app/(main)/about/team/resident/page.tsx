import { PublicPhotoSection } from "@/shared/components/editorial/PublicPhotoSection";
import type { Metadata } from "next";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { Kicker, Mark, PageHero, PaperCard } from "@/shared/components/editorial";
import { ResidentsTeam } from "@/features/Entities/members/components/ResidentsTeam";

export const metadata: Metadata = {
  title: "Residents | YAD Cambodia",
  description: "Meet the dedicated university students living and learning at YAD Cambodia.",
};

export default function ResidentTeamPage() {
  return (
    <main className="pb-section-gap bg-background">
      {/* Content approval pending: resident introduction remains flagged in DESIGN-REFACTOR-PLAN.md. */}
      <PageHero
        kicker="Our Community"
        title={
          <>
            The <Mark>Residents</Mark>.
          </>
        }
        intro={
          <p>
            YAD is guided by a dedicated team of professionals and a volunteer Board of Directors
            committed to transparency, accountability, and sustainable impact.
          </p>
        }
      />
      <div className="container mx-auto max-w-container-max px-4 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <ResidentsTeam />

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
      <PublicPhotoSection collection="residents" />
    </main>
  );
}
