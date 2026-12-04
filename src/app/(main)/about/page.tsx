import { PublicPhotoSection } from "@/shared/components/editorial/PublicPhotoSection";
import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { AboutHero } from "@/features/Static/about/AboutHero";
import { OurStory } from "@/features/Static/about/OurStory";
import { CorePurpose } from "@/features/Static/about/CorePurpose";
import { TheoryOfChange } from "@/features/Static/about/TheoryOfChange";
import { CoreValues } from "@/features/Static/about/CoreValues";

export const metadata: Metadata = {
  title: "About Our Mission",
  description:
    "Learn about Youth Advancement for Development (YAD) and our mission to empower Cambodian youth through education, technology, and community support.",
  openGraph: {
    title: "About Our Mission | YAD Cambodia",
    description:
      "Learn about Youth Advancement for Development (YAD) and our mission to empower Cambodian youth through education, technology, and community support.",
    url: "https://yadkh.org/about",
  },
};

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://yadkh.org" },
    { name: "About Our Mission", url: "https://yadkh.org/about" },
  ];

  return (
    <main className="overflow-x-clip">
      <BreadcrumbSchema items={breadcrumbs} />
      <AboutHero />
      <OurStory />
      <CorePurpose />
      <PublicPhotoSection collection="about" />
      <CoreValues />
      <TheoryOfChange />
    </main>
  );
}
