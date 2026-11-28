import Image from "next/image";
import { JOURNEY_STAGES } from "@/shared/constants/infographic-tokens";
import { StageCard } from "./StageCard";

export function StudentJourneySection() {
  return (
    <section
      aria-labelledby="student-journey-title"
      className="mx-auto mb-section-gap max-w-container-max px-margin-mobile md:px-margin-desktop"
    >
      <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <header className="relative isolate overflow-hidden rounded-2xl bg-primary text-white lg:sticky lg:top-24">
          <Image
            src="/assets/images/donation-classroom.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 42vw, 92vw"
            className="-z-20 object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/60 to-transparent"
          />
          <div className="px-6 pb-8 pt-28 sm:p-10 sm:pt-48 lg:pt-72">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em]">
              The Student Pipeline
            </p>
            <h2
              id="student-journey-title"
              className="max-w-[10ch] text-5xl leading-[0.95] tracking-tight sm:text-6xl"
            >
              Journey of a Student.
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed">
              Follow six stages from a student’s first meeting with YAD to graduation and career
              support.
            </p>
          </div>
        </header>
        <ol className="relative divide-y divide-outline-variant/40 border-y border-outline-variant/40">
          {JOURNEY_STAGES.map((stage, index) => (
            <li key={stage.id}>
              <StageCard stage={stage} index={index} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
