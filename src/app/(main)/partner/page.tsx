import { PublicPhotoSection } from "@/shared/components/editorial/PublicPhotoSection";
import { partnerType, partnerWebsite } from "@/shared/constants/partners";
import { PartnerHero } from "@/features/Entities/partners/components/PartnerHero";
import { PartnerGrid } from "@/features/Entities/partners/components/PartnerGrid";
import { PartnerCTA } from "@/features/Entities/partners/components/PartnerCTA";
import { Metadata } from "next";
import { getPartners } from "@/server/public-data";
import type { PartnerItem } from "@/features/Entities/partners/types/partner.types";

export const metadata: Metadata = {
  title: "Our Partners - Youth Advancement for Development",
  description: "Driving Change Through Strategic Partnerships.",
};

export default async function PartnerPage() {
  const dbPartners = await getPartners();

  const partners: PartnerItem[] = dbPartners.map((row) => ({
    id: row.id,
    name: row.name,
    type: partnerType(row.partnership_type),
    websiteUrl: partnerWebsite(row.website_url),
    logoUrl: row.logo_url || null,
  }));

  return (
    <main className="flex-grow">
      <PartnerHero />
      <PartnerGrid partners={partners} />
      <PublicPhotoSection collection="partners" />
      <PartnerCTA />
    </main>
  );
}
