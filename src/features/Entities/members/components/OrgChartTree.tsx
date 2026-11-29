import { TeamMemberCard } from "./TeamMemberCard";
import type { TeamMember } from "@/features/Entities/members/types/member.types";

interface OrgChartTreeProps {
  founder: TeamMember | null;
  coFounders: TeamMember[];
}

export function OrgChartTree({ founder, coFounders }: OrgChartTreeProps) {
  const colleagues = coFounders.length > 0 && (
    <ul
      role="list"
      aria-label="Co-founders and board members"
      className="grid w-full grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3"
    >
      {coFounders.map((member) => (
        <li
          key={member.id}
          className="w-full max-w-xs md:odd:-rotate-1 md:even:rotate-1 [&>a]:rotate-0"
        >
          <TeamMemberCard headingLevel="h2" {...member} href={`/about/governance/${member.slug}`} />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="w-full py-10">
      {founder ? (
        <ul role="list" aria-label="Founding team">
          <li>
            <div className="mx-auto w-full max-w-xs">
              <TeamMemberCard
                headingLevel="h2"
                {...founder}
                href={`/about/governance/${founder.slug}`}
              />
            </div>
            {colleagues && (
              <div className="mt-12 border-t border-dashed border-primary/30 pt-12">
                {colleagues}
              </div>
            )}
          </li>
        </ul>
      ) : (
        colleagues
      )}
    </div>
  );
}
