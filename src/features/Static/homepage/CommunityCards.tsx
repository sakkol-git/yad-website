import { Suspense } from "react";
import { getMembersByCategory } from "@/server/public-data";
import { mapToTeamMember } from "@/features/Entities/members/mapMember";
import { TeamMemberCard } from "@/features/Entities/members/components/TeamMemberCard";

const MEMBER_GROUPS = [
  { category: "Founder", title: "Leadership & Governance", path: "/about/governance" },
  { category: "Resident", title: "Residents", path: "/about/team/resident" },
  { category: "Alumni", title: "Alumni", path: "/about/team/alumni" },
];

async function MemberCards({ category, path }: { category: string; path: string }) {
  const rows = await getMembersByCategory(category).catch(() => null);

  if (rows === null) {
    return (
      <p role="status" className="text-on-surface-variant">
        Member profiles could not be loaded. Please try again later.
      </p>
    );
  }

  if (rows.length === 0) {
    return <p className="text-on-surface-variant">No member profiles are published yet.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map(mapToTeamMember).map((member) => (
        <TeamMemberCard
          key={member.id}
          {...member}
          href={member.slug ? `${path}/${member.slug}` : undefined}
        />
      ))}
    </div>
  );
}

export function CommunityCards() {
  return (
    <section
      aria-labelledby="home-community"
      className="bg-background px-margin-mobile py-section-gap md:px-margin-desktop"
    >
      <div className="mx-auto max-w-container-max">
        <h2
          id="home-community"
          className="mb-12 text-3xl font-light tracking-tight text-primary md:text-4xl"
        >
          Meet our community
        </h2>
        <div className="space-y-16">
          {MEMBER_GROUPS.map(({ category, title, path }) => (
            <section key={category} aria-labelledby={`home-${category.toLowerCase()}`}>
              <h2
                id={`home-${category.toLowerCase()}`}
                className="mb-8 text-2xl font-light tracking-tight text-primary md:text-3xl"
              >
                {title}
              </h2>
              <Suspense
                fallback={
                  <p role="status" className="text-on-surface-variant">
                    Loading member profiles…
                  </p>
                }
              >
                <MemberCards category={category} path={path} />
              </Suspense>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
