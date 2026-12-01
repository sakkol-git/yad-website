import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgramDetailPage } from "@/features/Static/programs/detail/ProgramDetailPage";
import { getProgram, PROGRAMS } from "@/shared/constants/programs";

// Only the four programs exist; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PROGRAMS.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata(props: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const program = getProgram((await props.params).slug);
  if (!program) return {};
  return {
    title: `${program.title} | YAD Programs`,
    description: program.summary,
    alternates: { canonical: program.href },
    openGraph: {
      title: `${program.title} | YAD Cambodia`,
      description: program.summary,
      url: `https://yadkh.org${program.href}`,
    },
  };
}

export default async function ProgramPage(props: PageProps<"/programs/[slug]">) {
  const program = getProgram((await props.params).slug);
  if (!program) notFound();
  return <ProgramDetailPage program={program} />;
}
