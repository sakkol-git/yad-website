import { notFound } from "next/navigation";
import { MemberProfile } from "@/features/Entities/members/components/MemberProfile";
import Link from "next/link";
import type { Metadata } from "next";
import { MembersRepository } from "@/server/repositories/members";
import { createStaticClient } from "@/shared/lib/supabase/server";
import { getMemberBySlug } from "@/server/public-data";
import type { TeamMember } from "@/features/Entities/members/types/member.types";
import { mapToTeamMember } from "@/features/Entities/members/mapMember";

const membersRepo = new MembersRepository();

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  try {
    const memberRow = await getMemberBySlug(resolvedParams.slug);
    if (!memberRow) return { title: "Member Not Found" };

    const member = mapToTeamMember(memberRow);
    return {
      title: `${member.name} | Youth Advancement for Development`,
      description: `Learn more about ${member.name}, ${member.role} at Youth Advancement for Development.`,
    };
  } catch {
    return { title: "Member Not Found" };
  }
}

// Generate static params for all known members at build time
export async function generateStaticParams() {
  const supabase = createStaticClient();
  try {
    const slugs = await membersRepo.getAllPublicSlugs(supabase);
    return slugs.map((row) => ({
      slug: row.slug,
    }));
  } catch {
    return [];
  }
}

export default async function TeamMemberPage({ params }: PageProps) {
  const resolvedParams = await params;
  let member: TeamMember | null = null;
  try {
    const memberRow = await getMemberBySlug(resolvedParams.slug);
    if (memberRow) {
      member = mapToTeamMember(memberRow);
    }
  } catch (error) {
    console.error("Error fetching member:", error);
  }

  if (!member) {
    notFound();
  }

  return (
    <main className="bg-background pt-28 pb-section-gap md:pt-32">
      {/* Back Navigation */}
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-8">
        {/* Lined up with the profile column below. */}
        <div className="mx-auto w-full max-w-5xl">
          <Link
            href="/about/governance"
            className="rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background inline-flex min-h-10 items-center gap-2 text-on-surface-variant hover:text-primary transition-colors duration-200 font-body-md text-body-md group"
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-xl motion-safe:group-hover:-translate-x-1 transition-transform duration-200 motion-reduce:transition-none"
            >
              arrow_back
            </span>
            Back to Leadership & Governance
          </Link>
        </div>
      </div>

      <MemberProfile member={member} />
    </main>
  );
}
