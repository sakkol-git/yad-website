import { SectionContainer } from "@/shared/components/layout/SectionContainer";
import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import Image from "next/image";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { TextReveal } from "@/shared/components/animations/TextReveal";

export const metadata: Metadata = {
  title: "Porridge & Nutrition Support Program | YAD Programs",
  description:
    "Discover YAD's Porridge & Nutrition Support Program program, a nutrition initiative combating malnutrition in Cambodian children with local communities.",
};

export default function PorridgeForHopePage() {
  const breadcrumbs = [
    { name: "Home", url: "https://yadkh.org" },
    { name: "Programs", url: "https://yadkh.org/programs" },
    {
      name: "Porridge & Nutrition Support Program",
      url: "https://yadkh.org/programs/porridge-for-hope",
    },
  ];

  return (
    <main className="relative w-full bg-background pt-36 pb-16 lg:pt-48 lg:pb-24 overflow-hidden border-b border-outline-variant/30">
      <SectionContainer as="div" padY={false}>
        <RevealOnScroll>
          <BreadcrumbSchema items={breadcrumbs} />

          <div className="mb-16">
            <span className="block text-primary kicker-label mb-4">Programs</span>
            <TextReveal
              as="h1"
              text="Porridge & Nutrition Support Program"
              className="text-display-lg text-primary font-light mb-6"
            />
            <p className="text-base md:text-lg text-on-surface-variant font-light leading-relaxed max-w-[68ch]">
              Combating malnutrition and strengthening communities through consistent nutritional
              support with local communities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <TextReveal
                as="h2"
                text="Nutrition & Food Security"
                className="text-headline-lg font-light text-primary tracking-tighter leading-[1.0] mb-6"
              />
              <p className="text-base md:text-lg text-on-surface-variant font-light leading-relaxed mb-8">
                YAD and its partners prepare enriched porridge and other meals for community
                children. Activities also include hygiene, reading and community cleanup.
              </p>

              <div className="bg-surface dark:bg-surface backdrop-blur-xl border border-outline-variant/30 hover:border-primary/40 transition-colors duration-300 p-8 rounded-md mb-8">
                <h3 className="text-2xl font-light text-on-surface tracking-tight mb-4 flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-3xl">
                    local_dining
                  </span>
                  Program Delivery
                </h3>
                <ul className="space-y-3 text-on-surface-variant text-base md:text-lg font-light leading-relaxed">
                  <li>
                    <strong>Frequency:</strong> Once or twice monthly, as described in the brochure
                  </li>
                  <li>
                    <strong>Reach:</strong> 80–150 children per gathering, as described in the
                    brochure
                  </li>
                  <li>
                    <strong>Locations:</strong> Community gatherings
                  </li>
                </ul>
              </div>

              <h3 className="text-2xl font-light text-on-surface tracking-tight mb-4">
                Community Integration
              </h3>
              <p className="text-base md:text-lg text-on-surface-variant font-light leading-relaxed">
                YAD’s team and partners prepare meals together and help children learn about healthy
                living and caring for their community.
              </p>
            </div>

            <div className="bg-surface dark:bg-surface backdrop-blur-xl border border-outline-variant/30 rounded-md overflow-hidden shadow-ambient p-4 group h-fit">
              <div className="rounded-sm overflow-hidden w-full h-auto">
                <Image
                  src="/assets/images/yad-1.webp"
                  alt="YAD community activities"
                  className="w-full h-auto group-hover:scale-105 transition-transform duration-700"
                  width={800}
                  height={600}
                />
              </div>
              <p className="text-sm text-center mt-3 text-on-surface-variant italic">
                Children from the community receiving nutrition support.
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </SectionContainer>
    </main>
  );
}
