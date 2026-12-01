import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CenterDetailPage } from "@/features/Static/centers/CenterDetailPage";
import { CENTERS, getCenter } from "@/shared/constants/centers";

// Only YAD's own centers exist; any other address is not found.
export const dynamicParams = false;

export function generateStaticParams() {
  return CENTERS.map((center) => ({ slug: center.slug }));
}

export async function generateMetadata(
  props: PageProps<"/community-centers/[slug]">,
): Promise<Metadata> {
  const center = getCenter((await props.params).slug);
  if (!center) return {};
  return {
    title: `${center.name} | Community Centers`,
    description: center.summary,
    alternates: { canonical: center.href },
    openGraph: {
      title: `${center.name} | YAD Cambodia`,
      description: center.summary,
      url: `https://yadkh.org${center.href}`,
    },
  };
}

export default async function CenterPage(props: PageProps<"/community-centers/[slug]">) {
  const center = getCenter((await props.params).slug);
  if (!center) notFound();
  return <CenterDetailPage center={center} />;
}
