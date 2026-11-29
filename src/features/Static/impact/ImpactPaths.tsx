import { Kicker, Mark, Statement, JourneyPath } from "@/shared/components/editorial";
import { ImpactPathCard } from "./ImpactPathCard";
import { PATHS } from "@/shared/constants/impact";
export function ImpactPaths() {
  return (
    <section id="pathways" className="bg-background px-6 py-24 md:px-12 lg:px-16">
      <div className="mx-auto max-w-container-max">
        <Kicker>Take action</Kicker>
        <Statement>
          Choose Your <Mark accent>Impact Path.</Mark>
        </Statement>
        <div className="relative mt-14">
          <JourneyPath />
          <div className="relative grid gap-8 md:grid-cols-3">
            {PATHS.map((path) => (
              <ImpactPathCard key={path.title} {...path} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
