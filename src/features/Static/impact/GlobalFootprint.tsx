import { CalendarDays, MapPin, School } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";
import { TextReveal } from "@/shared/components/animations/TextReveal";
import { AnimatedCounter } from "@/shared/components/animations/AnimatedCounter";
import { IMPACT_NODES } from "@/shared/constants/infographic-tokens";
import { getImpactStatsAction } from "@/server/actions/impact.actions";

export async function GlobalFootprint() {
  const stats = await getImpactStatsAction();
  const metrics = [
    {
      ...(stats?.eventsRun
        ? { value: stats.eventsRun, label: "Community events recorded" }
        : {
            value: new Set(IMPACT_NODES.flatMap((node) => node.programTypes)).size,
            label: "Program types on the map",
          }),
      Icon: CalendarDays,
      colors: "bg-primary-fixed text-on-primary-fixed",
    },
    {
      ...(stats?.residents
        ? { value: stats.residents, label: "Current residents in our dormitory program" }
        : {
            value: IMPACT_NODES.filter((node) => node.programTypes.includes("Community Schools"))
              .length,
            label: "Mapped locations with community schools",
          }),
      Icon: School,
      colors: "bg-tertiary-fixed text-on-tertiary-fixed",
    },
  ];

  const maxPrograms = Math.max(1, ...IMPACT_NODES.map((node) => node.programTypes.length));

  return (
    <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-section-gap">
      <RevealOnScroll className="mb-12 md:mb-16">
        <TextReveal
          as="h2"
          text="Our Global Footprint"
          className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary"
        />
      </RevealOnScroll>
      <StaggerGroup stagger={0.08} y={12} className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card className="flex flex-col justify-between gap-8 bg-surface-container-low p-6 shadow-ambient md:col-span-2 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="grid size-16 place-items-center rounded-full bg-secondary-container text-on-secondary-container">
              <MapPin aria-hidden="true" size={30} />
            </span>
            <span className="rounded-full bg-surface px-4 py-1 text-sm font-semibold text-primary">
              Cambodia
            </span>
          </div>
          <div>
            <div className="font-display-lg text-6xl text-primary md:text-display-lg">
              <AnimatedCounter value={IMPACT_NODES.length} />
            </div>
            <p className="mt-2 text-body-md text-on-surface-variant">Locations on our impact map</p>
          </div>
        </Card>
        {metrics.map(({ value, label, Icon, colors }) => (
          <Card
            key={label}
            className={`flex flex-col justify-between gap-8 border-0 p-6 shadow-ambient md:p-8 ${colors}`}
          >
            <span className="grid size-12 place-items-center rounded-full bg-surface/50">
              <Icon aria-hidden="true" />
            </span>
            <div>
              <div className="font-headline-lg text-headline-lg">
                <AnimatedCounter value={value} />
              </div>
              <p className="mt-2 text-body-md">{label}</p>
            </div>
          </Card>
        ))}
        <Card className="bg-surface-container-highest p-6 md:col-span-2 md:p-8">
          <h3 className="font-headline-md text-headline-md text-primary">Programs by location</h3>
          <ul
            className="mt-6 flex items-end gap-3"
            aria-label="Program types listed on the impact map"
          >
            {IMPACT_NODES.map((node) => (
              <li key={node.id} className="flex min-w-0 flex-1 flex-col text-center">
                <div className="flex h-24 flex-col justify-end">
                  <span className="text-sm font-semibold text-primary">
                    {node.programTypes.length}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mx-auto w-3/4 max-w-16 rounded-t-sm bg-secondary"
                    style={{ height: `${(node.programTypes.length / maxPrograms) * 72}px` }}
                  />
                </div>
                <span className="mt-2 min-h-8 break-words text-xs text-on-surface-variant">
                  {node.name}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </StaggerGroup>
    </section>
  );
}
