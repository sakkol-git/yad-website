import Link from "next/link";
import { Mark, PageHero } from "@/shared/components/editorial";
import { PROGRAM_PHOTOS, PROGRAMS } from "@/shared/constants/programs";
import { Button } from "@/shared/components/ui/Button";

/** /programs opening: the brochure's tagline, its vision and a shortcut to each program. */
export function ProgramsHero() {
  return (
    <PageHero
      kicker="Our programs"
      title={
        <>
          Empowering a new generation of <Mark accent>young leaders.</Mark>
        </>
      }
      intro="To transform and empower youth to become future leaders who drive positive change in society."
      image={PROGRAM_PHOTOS.childrenTogether}
    >
      <nav aria-label="Programs on this page" className="w-full">
        <ul className="flex flex-wrap gap-2">
          {PROGRAMS.map((program) => (
            <li key={program.slug}>
              <Button variant="secondary-container" size="sm" asChild>
                <Link href={`#${program.slug}`}>
                  <span aria-hidden="true" className="material-symbols-outlined text-[20px]!">
                    {program.icon}
                  </span>
                  {program.short === "DYTP" ? "Dormitory (DYTP)" : program.short}
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      </nav>
    </PageHero>
  );
}
