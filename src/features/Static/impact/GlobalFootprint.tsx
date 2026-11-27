import { Card, CardContent } from "@/shared/components/ui/Card";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";
import { TextReveal } from "@/shared/components/animations/TextReveal";
import { AnimatedCounter } from "@/shared/components/animations/AnimatedCounter";
import { getImpactStatsAction } from "@/server/actions/impact.actions";

/** Shows only figures recorded in the database; hidden when there are none. */
export async function GlobalFootprint() {
  const stats = await getImpactStatsAction();
  const cards = [
    {
      value: stats?.eventsRun ?? 0,
      icon: "event_available",
      label: "Community events recorded",
    },
    {
      value: stats?.residents ?? 0,
      icon: "school",
      label: "Current residents in our dormitory program",
    },
  ].filter((card) => card.value > 0);

  if (cards.length === 0) return null;

  return (
    <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-section-gap">
      <RevealOnScroll className="mb-16">
        <TextReveal
          as="h2"
          text="Our Footprint"
          className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-4"
        />
      </RevealOnScroll>
      <StaggerGroup stagger={0.08} y={12} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card) => (
          <Card
            key={card.label}
            className="bg-surface-container-low p-0 border border-outline-variant/30"
          >
            <CardContent className="flex flex-col gap-6 p-8">
              <span className="material-symbols-outlined text-3xl text-primary" aria-hidden="true">
                {card.icon}
              </span>
              <div>
                <div className="font-display-lg text-6xl text-primary mb-2">
                  <AnimatedCounter value={card.value} />
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">{card.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </StaggerGroup>
    </section>
  );
}
