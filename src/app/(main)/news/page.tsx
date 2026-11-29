import { CambodiaImpactMap } from "@/features/Static/impact/CambodiaImpactMap/CambodiaImpactMap";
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
    <main className="bg-background px-margin-mobile pb-section-gap pt-32 md:px-margin-desktop">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://yadkh.org" },
          { name: "News & Updates", url: "https://yadkh.org/news" },
        ]}
      />
      <div className="mx-auto max-w-container-max">
        <header className="mb-12 border-b border-outline-variant/40 pb-10">
          <h1 className="text-4xl font-light tracking-tight text-primary md:text-6xl">
            News & Updates
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-on-surface-variant">
            Stories, program news and moments from our community.
          </p>
        </header>
        <CommunityUpdates headingLevel="h2" />
        <CambodiaImpactMap />
        <div className="mt-12 flex flex-wrap gap-6 border-t border-outline-variant/40 pt-8">
          <Link className="text-primary underline underline-offset-4" href="#footer-newsletter">
            Subscribe for updates
          </Link>
          <Link className="text-primary underline underline-offset-4" href="/impact">
            Explore our impact
          </Link>
        </div>
      </div>
    </main>
  );
}
