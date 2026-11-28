import { SectionContainer } from "@/shared/components/layout/SectionContainer";
import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import Image from "next/image";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { TextReveal } from "@/shared/components/animations/TextReveal";

export const metadata: Metadata = {
  title: "Dormitory and Youth Training Program (DYTP) | YAD Programs",
  description:
    "Learn about YAD's Dormitory and Youth Training Program (DYTP) providing housing, scholarships, and life skills training to marginalized Cambodian youth.",
};

export default function DLTCPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://yadkh.org" },
    { name: "Programs", url: "https://yadkh.org/programs" },
    { name: "DYTP", url: "https://yadkh.org/programs/dltc" },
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
              text="Dormitory and Youth Training Program (DYTP)"
              className="text-display-lg text-primary font-light mb-6"
            />
            <p className="text-base md:text-lg text-on-surface-variant font-light leading-relaxed max-w-[68ch]">
              The DYTP is a core program of Youth Advancement for Development (YAD) supporting
              marginalized Cambodian youths from remote provinces and urban slum communities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <TextReveal
                as="h2"
                text="Program Overview"
                className="text-headline-lg font-light text-primary tracking-tighter leading-[1.0] mb-6"
              />
              <p className="text-base md:text-lg text-on-surface-variant font-light leading-relaxed mb-8">
                YAD’s brochure describes housing and support for 25 first-generation university
                students. The program particularly supports young women and welcomes students of
                other genders. Residents have access to academic resources and leadership and life
                skills training.
              </p>

              <h3 className="text-2xl font-light text-on-surface tracking-tight mb-4">
                Support for Poor Students
              </h3>
              <ul className="list-disc pl-5 mb-10 space-y-2 text-on-surface-variant text-base md:text-lg font-light leading-relaxed">
                <li>Dormitory housing at the DYTP in central Phnom Penh</li>
                <li>Internet access, a computer lab and a library</li>
                <li>University Scholarships</li>
              </ul>

              <h3 className="text-2xl font-light text-on-surface tracking-tight mb-4">
                Activities and Services
              </h3>
              <ul className="list-disc pl-5 mb-8 space-y-2 text-on-surface-variant text-base md:text-lg font-light leading-relaxed">
                <li>Community service and teaching experience</li>
                <li>
                  Leadership workshops on time management, communication and preparing for work
                </li>
                <li>Extensive life skills training and programs</li>
                <li>English and computer classes</li>
                <li>Expert Guest speakers</li>
              </ul>
            </div>

            <div className="bg-surface dark:bg-surface backdrop-blur-xl border border-outline-variant/30 rounded-md overflow-hidden shadow-ambient p-4 group h-fit">
              <div className="rounded-sm overflow-hidden w-full h-auto">
                <Image
                  src="/assets/images/yad-6.webp"
                  alt="Students waving from balconies of the DYTP building"
                  className="w-full h-auto group-hover:scale-105 transition-transform duration-700"
                  width={800}
                  height={600}
                />
              </div>
              <p className="text-sm text-center mt-3 text-on-surface-variant italic">
                One of the YAD programs, Dormitory and Youth Training Program
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </SectionContainer>
    </main>
  );
}
