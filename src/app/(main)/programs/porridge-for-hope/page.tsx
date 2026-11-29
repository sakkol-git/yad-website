import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { Mark, PageHero, PaperCard, PhotoPrint } from "@/shared/components/editorial";
export const metadata: Metadata = {
  title: "Porridge & Nutrition Support Program | YAD Programs",
  description:
    "Discover YAD's Porridge & Nutrition Support Program program, a nutrition initiative combating malnutrition in Cambodian children with local communities.",
};

export default function ProgramPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://yadkh.org" },
    { name: "Programs", url: "https://yadkh.org/programs" },
    {
      name: "Porridge & Nutrition Support Program",
      url: "https://yadkh.org/programs/porridge-for-hope",
    },
  ];
  return (
    <main className="overflow-x-clip pb-section-gap">
      <BreadcrumbSchema items={breadcrumbs} />
      <PageHero
        kicker="Programs"
        title={
          <>
            Porridge & <Mark>Nutrition Support Program</Mark>
          </>
        }
        intro="Meals and activities that support community children and healthy living."
      />
      <section className="container mx-auto grid max-w-container-max items-start gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <PaperCard tone="sky">
          <h2 className="text-3xl font-semibold">Nutrition and community support</h2>
          <p className="mt-6 leading-relaxed">
            YAD’s brochure describes meals prepared once or twice monthly for 80–150 children per
            gathering. These figures describe the brochure’s account of the program.
          </p>
          <ul className="mt-6 list-disc space-y-3 pl-5">
            <li>Enriched porridge prepared with vegetables and meat</li>
            <li>Other foods including noodles, curry and bread</li>
            <li>Hygiene, ethics and reading activities</li>
            <li>Community cleanup</li>
          </ul>
          <p className="mt-6 leading-relaxed">
            YAD’s team and partners prepare meals together and help children learn about healthy
            living and caring for their community.
          </p>
        </PaperCard>
        <PhotoPrint
          src="/assets/images/yad-1.webp"
          alt="YAD community activities"
          caption="Children from the community receiving nutrition support."
          ratio="aspect-[4/3]"
          sizes="(min-width:1024px) 50vw, 100vw"
          tilt="right"
        />
      </section>
    </main>
  );
}
