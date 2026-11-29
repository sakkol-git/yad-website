import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { Mark, PageHero, PaperCard, PhotoPrint } from "@/shared/components/editorial";
export const metadata: Metadata = {
  title: "Dormitory and Youth Training Program (DYTP) | YAD Programs",
  description:
    "Learn about YAD's Dormitory and Youth Training Program (DYTP) providing housing, scholarships, and life skills training to marginalized Cambodian youth.",
};

export default function ProgramPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://yadkh.org" },
    { name: "Programs", url: "https://yadkh.org/programs" },
    { name: "DYTP", url: "https://yadkh.org/programs/dltc" },
  ];
  return (
    <main className="overflow-x-clip pb-section-gap">
      <BreadcrumbSchema items={breadcrumbs} />
      <PageHero
        kicker="Programs"
        title={
          <>
            Dormitory and Youth Training Program (<Mark>DYTP</Mark>)
          </>
        }
        intro="Housing, academic resources and leadership training for rural students pursuing higher education in Phnom Penh."
      />
      <section className="container mx-auto grid max-w-container-max items-start gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <PaperCard tone="forest">
          <h2 className="text-3xl font-semibold">Program overview</h2>
          <p className="mt-6 leading-relaxed">
            YAD’s brochure describes housing and support for 25 first-generation university
            students. The program particularly supports young women and welcomes students of other
            genders.
          </p>
          <ul className="mt-6 list-disc space-y-3 pl-5">
            <li>Safe, affordable dormitory housing</li>
            <li>Internet access, a computer lab and a library</li>
            <li>University education opportunities</li>
            <li>Leadership workshops, English and life skills</li>
            <li>Community service, teaching experience and guest speakers</li>
          </ul>
          <p className="mt-6 leading-relaxed">
            Residents develop practical leadership skills while serving as teaching assistants in
            local communities.
          </p>
        </PaperCard>
        <PhotoPrint
          src="/assets/images/yad-6.webp"
          alt="YAD community activities"
          caption="One of the YAD programs, Dormitory and Youth Training Program"
          ratio="aspect-[4/3]"
          sizes="(min-width:1024px) 50vw, 100vw"
          tilt="right"
        />
      </section>
    </main>
  );
}
