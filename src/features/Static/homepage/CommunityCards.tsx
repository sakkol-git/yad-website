import { Suspense } from "react";
import { getMembersByCategory } from "@/server/public-data";
import { mapToTeamMember } from "@/features/Entities/members/mapMember";
import { TeamMemberCard } from "@/features/Entities/members/components/TeamMemberCard";
import { Kicker, Mark, Statement } from "@/shared/components/editorial";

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
    <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map(mapToTeamMember).map((member) => (
        <TeamMemberCard
          key={member.id}
          {...member}
          headingLevel="h4"
          href={member.slug ? `${path}/${member.slug}` : undefined}
        />
      ))}
    </div>
  );
}

export function CommunityCards() {
  return (
    <section aria-labelledby="home-community" className="bg-background py-24 lg:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Kicker>Real people</Kicker>
        <Statement id="home-community" className="mb-14">
          Meet our{" "}
          <Mark variant="scribble" accent className="text-primary">
            community
          </Mark>
        </Statement>
        <div className="space-y-20">
          {MEMBER_GROUPS.map(({ category, title, path }) => (
            <section key={category} aria-labelledby={`home-${category.toLowerCase()}`}>
              <h3
                id={`home-${category.toLowerCase()}`}
                className="mb-10 border-b border-dashed border-primary/30 pb-4 text-2xl font-semibold tracking-tight text-primary md:text-3xl"
              >
                {title}
              </h3>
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
