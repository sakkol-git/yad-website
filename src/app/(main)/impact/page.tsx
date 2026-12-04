import { PublicPhotoSection } from "@/shared/components/editorial/PublicPhotoSection";
import { ImpactOverview } from "@/features/Static/impact/ImpactOverview";
import { MeasurableImpactSection } from "@/features/Static/homepage/MeasurableImpactSection";
import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { ImpactHero } from "@/features/Static/impact/ImpactHero";

export const metadata: Metadata = {
  title: "Our Impact & Stories",
  description:
    "Learn how YAD supports education, housing and youth leadership through community service.",
  openGraph: {
    title: "Our Impact & Stories | YAD Cambodia",
    description:
      "Learn how YAD supports education, housing and youth leadership through community service.",
    url: "https://yadkh.org/impact",
  },
};

export default function ImpactPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://yadkh.org" },
    { name: "Our Impact", url: "https://yadkh.org/impact" },
  ];

  return (
    <main className="flex-grow pb-section-gap">
      <BreadcrumbSchema items={breadcrumbs} />
      <ImpactHero />
      <MeasurableImpactSection />
      <PublicPhotoSection collection="impact" />
      <ImpactOverview />
    </main>
  );
}
