import { PublicPhotoSection } from "@/shared/components/editorial/PublicPhotoSection";
import { CambodiaImpactMap } from "@/features/Static/impact/CambodiaImpactMap/CambodiaImpactMap";
import { Mark, PageHero } from "@/shared/components/editorial";
import type { Metadata } from "next";
import Link from "next/link";
import { CommunityUpdates } from "@/features/Static/impact/CommunityUpdates";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "News & Updates",
  description: "Program news and community updates from YAD Cambodia.",
  openGraph: {
    title: "News & Updates | YAD Cambodia",
    description: "Program news and community updates from YAD Cambodia.",
    url: "https://yadkh.org/news",
  },
};

export default function NewsPage() {
  return (
    <main className="bg-background pb-section-gap">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://yadkh.org" },
          { name: "News & Updates", url: "https://yadkh.org/news" },
        ]}
      />
      <PageHero
        kicker="News & Updates"
        title={
          <>
            News & <Mark accent>Updates</Mark>
          </>
        }
        intro={<p>Stories, program news and moments from our community.</p>}
      />
      <div className="container mx-auto max-w-container-max px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <CommunityUpdates headingLevel="h2" />
        <PublicPhotoSection collection="news" />
        <CambodiaImpactMap />
        <div className="mt-12 flex flex-wrap gap-6 border-t border-outline-variant/40 pt-8">
          <Link
            className="rounded-sm text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            href="#footer-newsletter"
          >
            Subscribe for updates
          </Link>
          <Link
            className="rounded-sm text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            href="/impact"
          >
            Explore our impact
          </Link>
        </div>
      </div>
    </main>
  );
}
