/** Manually maintained public content. Set values only with a reporting period and source. */
export const IMPACT_REPORTING: {
  period: string;
  source: string;
  metrics: { label: string; value: string | null; description: string }[];
} = {
  period: "",
  source: "",
  metrics: [
    {
      label: "Students housed",
      value: null,
      description: "Students supported through the dormitory program during the reporting period.",
    },
    {
      label: "Children reached",
      value: null,
      description: "Children participating in community education during the reporting period.",
    },
    {
      label: "Nutrition gatherings",
      value: null,
      description: "Community meal gatherings held during the reporting period.",
    },
  ],
};

export interface CommunityUpdate {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD, displayed as written without timezone conversion.
  category: string;
  summary: string;
  image?: { src: string; alt: string };
  href?: string;
}

/** Add approved updates here, newest first. Each entry renders on /news and the first three on /impact. */
export const COMMUNITY_UPDATES: CommunityUpdate[] = [];
