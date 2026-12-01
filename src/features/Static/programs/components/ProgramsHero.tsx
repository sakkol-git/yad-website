import Link from "next/link";
import { Mark, PageHero } from "@/shared/components/editorial";
import { PROGRAM_PHOTOS, PROGRAMS } from "@/shared/constants/programs";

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
              <Link
                href={`#${program.slug}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/25 bg-surface px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                  {program.icon}
                </span>
                {program.short === "DYTP" ? "Dormitory (DYTP)" : program.short}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </PageHero>
  );
}
