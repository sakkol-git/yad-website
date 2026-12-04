import Link from "next/link";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";
import { Kicker, KramaBand, Mark, Statement } from "@/shared/components/editorial";
import { Button } from "@/shared/components/ui/Button";
import { CORE_VALUES } from "@/shared/constants/programs";

/**
 * How the programs feed each other: the brochure's service-learning model, where dormitory
 * residents teach in local communities. Shown on /programs and on every program page.
 */
export function ServiceLearning({ kicker = "How the programs connect" }: { kicker?: string }) {
  return (
    <section
      aria-labelledby="service-learning"
      className="relative overflow-hidden bg-primary py-24 text-on-primary lg:py-32"
    >
      <KramaBand tone="saffron" className="absolute inset-x-0 top-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-secondary-fixed/15 blur-3xl"
      />
      <div className="container relative mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <Kicker tone="light">{kicker}</Kicker>
        <Statement id="service-learning" className="max-w-4xl scroll-mt-28 text-on-primary">
          Our unique{" "}
          <Mark variant="scribble" accent>
            service-learning
          </Mark>{" "}
          model.
        </Statement>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-on-primary/90">
          Dormitory residents serve as teaching assistants in poor local communities, developing
          practical leadership skills while gaining firsthand understanding of societal challenges.
        </p>

        <ol className="mt-14 grid gap-4 md:grid-cols-3 md:gap-0">
          {[
            {
              icon: "night_shelter",
              title: "Supported",
              text: "Residents receive housing, education and training through DYTP.",
              href: "/programs/dytp",
              link: "DYTP",
            },
            {
              icon: "school",
              title: "Trained",
              text: "They build leadership, English and soft/life skills.",
              href: "/programs/dytp",
              link: "Leadership training",
            },
            {
              icon: "volunteer_activism",
              title: "Serving",
              text: "They teach and support community children and youth.",
              href: "/programs/community-education",
              link: "Community education",
            },
          ].map((step, i) => (
            <li key={step.title} className="relative md:px-6 md:first:pl-0 md:last:pr-0">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute -left-3 top-7 hidden text-on-primary/60 md:block"
                >
                  <span className="material-symbols-outlined">arrow_forward</span>
                </span>
              )}
              <div className="h-full rounded-md bg-white/10 p-6">
                <span
                  aria-hidden="true"
                  className="flex size-12 items-center justify-center rounded-full bg-secondary-container text-2xl text-on-secondary-container"
                >
                  <span className="material-symbols-outlined">{step.icon}</span>
                </span>
                <h3 className="mt-5 text-2xl font-medium leading-tight tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-on-primary/85">{step.text}</p>
                <Link
                  href={step.href}
                  className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-bold underline underline-offset-4"
                >
                  {step.link}
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** The ACTIONS core values as a row of letter tiles. */
export function CoreValues() {
  return (
    <section aria-labelledby="core-values" className="bg-background py-24 lg:py-32">
      <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>Our core values</Kicker>
            <Statement id="core-values">
              Growing through <Mark accent>ACTIONS.</Mark>
            </Statement>
          </div>
          <p className="leading-relaxed text-on-surface-variant lg:col-span-5">
            Our core values promote action-oriented growth and leadership among youth, and guide our
            team in how they act with themselves, peers, stakeholders, partners and communities.
          </p>
        </div>
        <StaggerGroup className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {CORE_VALUES.map((value, i) => (
            <div
              key={value.name}
              className={
                [
                  "bg-primary text-on-primary",
                  "bg-secondary-container text-on-secondary-container",
                  "bg-tertiary-container text-on-tertiary-container",
                ][i % 3] +
                " flex h-full flex-col rounded-md p-5 shadow-[0_18px_40px_-20px_rgb(17_20_19/0.45)] transition-[rotate] duration-300 md:odd:-rotate-2 md:even:rotate-2 motion-safe:md:hover:rotate-0"
              }
            >
              <span
                aria-hidden="true"
                className="font-[family-name:var(--font-playfair-display)] text-6xl italic leading-none"
              >
                {value.letter}
              </span>
              <h3 className="mt-4 text-base font-bold">{value.name}</h3>
              <p className="mt-1 text-sm leading-snug opacity-90">{value.text}</p>
            </div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

/** Volunteer and donate, worded from the brochure's Get Involved panel. */
export function ProgramsGetInvolved() {
  return (
    <section
      aria-labelledby="programs-get-involved"
      className="bg-background px-4 pb-8 sm:px-6 lg:px-8"
    >
      <div className="relative mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        <div className="relative rounded-md bg-secondary-container p-8 text-on-secondary-container shadow-[0_18px_40px_-20px_rgb(17_20_19/0.45)] md:-rotate-1 md:p-10">
          <span
            aria-hidden="true"
            className="krama absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rotate-2 opacity-90"
          />
          <h2
            id="programs-get-involved"
            className="text-3xl font-medium leading-tight tracking-tight"
          >
            Volunteer
          </h2>
          <p className="mt-4 leading-relaxed">
            Your volunteering will make a difference in our vulnerable children’s lives. The
            volunteering period can be either short-term or long-term.
          </p>
          <Button variant="default" size="lg" className="mt-8" asChild>
            <Link href="/get-involved/volunteer">Volunteer</Link>
          </Button>
        </div>
        <div className="relative rounded-md bg-surface p-8 text-on-surface shadow-[0_18px_40px_-20px_rgb(17_20_19/0.45)] md:rotate-1 md:p-10">
          <h2 className="text-3xl font-medium leading-tight tracking-tight">Donate</h2>
          <p className="mt-4 leading-relaxed text-on-surface-variant">
            Any size and legal forms of donations will be deeply appreciated and will go directly to
            the people whom your kind support is intended.
          </p>
          <Button variant="secondary" size="lg" className="mt-8" asChild>
            <Link href="/donate">Donate</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
