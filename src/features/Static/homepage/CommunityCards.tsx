import Link from "next/link";

const COMMUNITY_LINKS = [
  {
    title: "Leadership & Governance",
    description: "Meet the people guiding YAD and its work.",
    href: "/about/governance",
    icon: "account_balance",
  },
  {
    title: "Residents",
    description: "Meet the students in our dormitory community.",
    href: "/about/team/resident",
    icon: "home",
  },
  {
    title: "Alumni",
    description: "Get to know members of YAD’s alumni community.",
    href: "/about/team/alumni",
    icon: "school",
  },
];

export function CommunityCards() {
  return (
    <section
      aria-labelledby="home-community"
      className="bg-background px-margin-mobile py-section-gap md:px-margin-desktop"
    >
      <div className="mx-auto max-w-container-max">
        <h2
          id="home-community"
          className="mb-8 text-3xl font-light tracking-tight text-primary md:text-4xl"
        >
          Meet our community
        </h2>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {COMMUNITY_LINKS.map(({ title, description, href, icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex h-full flex-col rounded-control border border-outline-variant/40 bg-background p-6 transition-colors hover:border-primary hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:p-8"
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined mb-6 text-3xl text-primary"
              >
                {icon}
              </span>
              <h3 className="text-2xl font-light tracking-tight text-on-surface">{title}</h3>
              <p className="mt-3 flex-grow text-on-surface-variant">{description}</p>
              <span
                aria-hidden="true"
                className="material-symbols-outlined mt-6 self-end text-primary"
              >
                arrow_forward
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
