import { TeamMemberCard } from "./TeamMemberCard";
import { getMembersByCategory } from "@/server/public-data";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";
import { mapToTeamMember } from "@/features/Entities/members/mapMember";

export async function ResidentsTeam() {
  const dbResidents = await getMembersByCategory("Resident");
  const residents = dbResidents.map(mapToTeamMember);

  if (residents.length === 0) {
    return null;
  }

  return (
    <section className="py-10">
      <div className="max-w-5xl mx-auto">
        <StaggerGroup
          y={28}
          className="grid grid-cols-1 items-stretch gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          {residents.map((member) => (
            <TeamMemberCard
              key={member.id}
              {...member}
              headingLevel="h2"
              href={`/about/team/resident/${member.slug}`}
            />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
