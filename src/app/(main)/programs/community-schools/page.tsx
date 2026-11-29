import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { Mark, PageHero, PaperCard, PhotoPrint } from "@/shared/components/editorial";
export const metadata: Metadata = {
  title: "Community Schools | YAD Programs",
  description:
    "Learn about YAD's Community Schools and Slum Education programs bringing English and Life Skills to marginalized areas in Cambodia.",
};

export default function ProgramPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://yadkh.org" },
    { name: "Programs", url: "https://yadkh.org/programs" },
    { name: "Community Schools", url: "https://yadkh.org/programs/community-schools" },
  ];
  return (
    <main className="overflow-x-clip pb-section-gap">
      <BreadcrumbSchema items={breadcrumbs} />
      <PageHero
        kicker="Programs"
        title={
          <>
            Community Schools & <Mark>Slum Education</Mark>
          </>
        }
        intro="Community education and enrichment for children and youth in underserved neighborhoods of Phnom Penh."
      />
      <section className="container mx-auto grid max-w-container-max items-start gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <PaperCard tone="butter">
          <h2 className="text-3xl font-semibold">Community learning</h2>
          <p className="mt-6 leading-relaxed">
            YAD’s brochure describes educational opportunities for more than 500 children in
            underserved communities.
          </p>
          <ul className="mt-6 list-disc space-y-3 pl-5">
            <li>Food donation</li>
            <li>English and computer classes</li>
            <li>Library activities and school trips</li>
            <li>Art and crafts</li>
            <li>Basic health and hygiene</li>
            <li>Parent engagement and support</li>
            <li>Sport and recreation</li>
          </ul>
          <p className="mt-6 leading-relaxed">
            Explore Ponlok Tompeang Center and how YAD residents support community learning.
          </p>
          <Link
            className="mt-6 inline-block font-semibold underline underline-offset-4"
            href="/community-centers"
          >
            Explore community centers
          </Link>
        </PaperCard>
        <PhotoPrint
          src="/assets/images/yad-5.webp"
          alt="YAD community activities"
          caption="Providing accessible learning resources to marginalized areas."
          ratio="aspect-[4/3]"
          sizes="(min-width:1024px) 50vw, 100vw"
          tilt="right"
        />
      </section>
    </main>
  );
}
