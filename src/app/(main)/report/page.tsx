import { PublicPhotoSection } from "@/shared/components/editorial/PublicPhotoSection";
import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { RadicalTransparency } from "@/features/Static/impact/RadicalTransparency";
import { getReports } from "@/server/public-data";
import { Database } from "@/shared/types/supabase";

type Report = Database["public"]["Tables"]["annual_reports"]["Row"];

export const metadata: Metadata = {
  title: "Radical Transparency & Annual Reports",
  description:
    "Explore YAD's annual reports and independent third-party audits. We are committed to an open-book policy.",
  openGraph: {
    title: "Radical Transparency | YAD Cambodia",
    description:
      "Explore YAD's annual reports and independent third-party audits. We are committed to an open-book policy.",
    url: "https://yadkh.org/report",
  },
};

export const revalidate = 3600; // 1 hour ISR cache

export default async function RadicalTransparencyPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://yadkh.org" },
    { name: "Radical Transparency", url: "https://yadkh.org/report" },
  ];

  // Cached; admin changes expire it.
  let reports: Report[] | null = null;
  try {
    reports = await getReports();
  } catch (err) {
    console.error("[RadicalTransparencyPage] Failed to fetch reports:", err);
  }

  return (
    <main className="flex-grow bg-background">
      <BreadcrumbSchema items={breadcrumbs} />
      <RadicalTransparency reports={reports} />
      <PublicPhotoSection collection="reports" />
    </main>
  );
}
