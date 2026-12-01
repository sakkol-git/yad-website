import Link from "next/link";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";
import { Mark, PaperCard } from "@/shared/components/editorial";
import { SpecialSection } from "@/features/Static/programs/detail/ProgramSpecials";

/** Chalk doodles are decoration only. */
const LESSONS = [
  { icon: "calculate", title: "Math", chalk: "1 + 2 = 3" },
  { icon: "translate", title: "English", chalk: "A  B  C" },
  { icon: "computer", title: "Computer skills", chalk: "</>" },
] as const;

/** Inside a center: a classroom chalkboard, then the support around the lessons. */
export function CenterClassroom({ name }: { name: string }) {
  return (
    <SpecialSection
      id="center-classroom"
      kicker="Classes with YAD residents"
      heading={
        <>
          Inside the <Mark accent>classroom.</Mark>
        </>
      }
      intro={`YAD dormitory residents teach children at ${name}, helping them practice math, English and computer skills.`}
      tone="surface"
    >
      <div className="relative mt-16 rounded-md border-[10px] border-secondary-text bg-primary p-5 text-on-primary shadow-[0_28px_60px_-28px_rgb(17_20_19/0.6)] sm:p-8">
        <StaggerGroup className="grid gap-5 md:grid-cols-3">
          {LESSONS.map((lesson) => (
            <div
              key={lesson.title}
              className="flex flex-col items-center gap-4 rounded-md border-2 border-dashed border-white/35 px-4 py-8 text-center"
            >
              <span
                aria-hidden="true"
                className="flex size-24 items-center justify-center rounded-full bg-white/15"
              >
                <span className="material-symbols-outlined text-[56px]!">{lesson.icon}</span>
              </span>
              <h3 className="text-2xl font-medium leading-tight tracking-tight">{lesson.title}</h3>
              <p
                aria-hidden="true"
                className="whitespace-pre font-[family-name:var(--font-playfair-display)] text-2xl italic text-secondary-fixed"
              >
                {lesson.chalk}
              </p>
            </div>
          ))}
        </StaggerGroup>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        <PaperCard tone="butter" tilt="left" tape>
          <h3 className="text-2xl font-medium leading-tight tracking-tight">
            Food and learning materials
          </h3>
          <p className="mt-4 leading-relaxed">
            YAD regularly provides food and supplies for lessons at the center. This support often
            arrives monthly.
          </p>
        </PaperCard>
        <PaperCard tone="sky" tilt="right" tape>
          <h3 className="text-2xl font-medium leading-tight tracking-tight">
            Meals and community events
          </h3>
          <p className="mt-4 leading-relaxed">
            Children at the center take part in the Porridge &amp; Nutrition Support Program and
            other community events supported by YAD.
          </p>
          <Link
            href="/programs/porridge-nutrition"
            className="mt-5 inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
          >
            Explore the nutrition program
          </Link>
        </PaperCard>
      </div>
    </SpecialSection>
  );
}
