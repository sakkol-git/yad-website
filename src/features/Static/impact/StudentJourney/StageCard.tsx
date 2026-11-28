import { ChevronDown } from "lucide-react";
import type { JourneyStage } from "@/shared/constants/infographic-tokens";

export function StageCard({ stage, index }: { stage: JourneyStage; index: number }) {
  return (
    <details
      name="student-journey-stage"
      open={index === 0}
      className="group rounded-sm open:bg-surface-container-low"
    >
      <summary className="flex cursor-pointer list-none items-center gap-4 px-3 py-5 text-primary focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-6 [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-outline-variant font-mono text-sm group-open:border-primary group-open:bg-primary group-open:text-on-primary"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="text-xl font-medium tracking-tight sm:text-2xl">{stage.title}</span>
        <ChevronDown
          aria-hidden="true"
          size={18}
          className="ml-auto shrink-0 group-open:rotate-180 motion-safe:transition-transform"
        />
      </summary>
      <div className="mx-4 mb-6 border-l-2 border-secondary/40 pl-4 sm:ml-11 sm:mr-8 sm:pl-8">
        <p className="max-w-prose leading-relaxed text-on-surface-variant">{stage.description}</p>
        <p className="mt-5 flex flex-wrap items-baseline gap-x-3 text-primary">
          <strong className="text-4xl font-medium tracking-tight">{stage.statNumber}</strong>
          <span className="text-sm">{stage.statLabel}</span>
        </p>
        {stage.donorImpact && (
          <p className="mt-3 text-sm font-semibold text-secondary">{stage.donorImpact}</p>
        )}
      </div>
    </details>
  );
}
