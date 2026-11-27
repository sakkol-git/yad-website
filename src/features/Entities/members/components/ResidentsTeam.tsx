import { TeamMemberCard } from "./TeamMemberCard";
import { getMembersByCategory } from "@/server/public-data";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";
import type { TeamMember } from "@/features/Entities/members/types/member.types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapToTeamMember(row: any): TeamMember {
  return {
    id: row.id,
    slug: row.slug || "",
    category: row.type.toLowerCase(),
    name: `${row.first_name} ${row.last_name}`.trim(),
    role: row.role || "",
    description: row.bio || "",
    image: row.avatar_url || "",
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    profile: row.profile as any,
  };
}

export async function ResidentsTeam() {
  const dbResidents = await getMembersByCategory("Resident");
  const residents = dbResidents.map(mapToTeamMember);

  if (residents.length === 0) {
    return null;
  }

  return (
    <section className="py-10">
      <div className="max-w-5xl mx-auto">
        <div>
          <StaggerGroup
            y={28}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 items-stretch"
          >
            {residents.map((member) => (
              <div key={member.id} className="w-full flex justify-center md:justify-start">
                <div className="w-full">
                  <TeamMemberCard {...member} href={`/about/team/resident/${member.slug}`} />
                </div>
              </div>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
