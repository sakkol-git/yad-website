/** Replace sample figures, period and source together, then set isSample to false. */
export const IMPACT_REPORTING: {
  isSample: boolean;
  period: string;
  source: string;
  metrics: { label: string; value: string | null; description: string }[];
} = {
  isSample: true,
  period: "January–June 2026 (sample)",
  source: "Illustrative figures for design preview; not verified YAD results.",
  metrics: [
    {
      label: "Students housed",
      value: "32",
      description: "Students supported through the dormitory program during the reporting period.",
    },
    {
      label: "Children reached",
      value: "640",
      description: "Children participating in community education during the reporting period.",
    },
    {
      label: "Nutrition gatherings",
      value: "12",
      description: "Community meal gatherings held during the reporting period.",
    },
  ],
};

export interface CommunityUpdate {
  id: string;
  isSample?: boolean;
  title: string;
  date: string; // YYYY-MM-DD, displayed as written without timezone conversion.
  category: string;
  summary: string;
  image?: { src: string; alt: string };
  href?: string;
}

/** Replace each sample with an approved update, including its date and image, then clear isSample. */
export const COMMUNITY_UPDATES: CommunityUpdate[] = [
  {
    id: "sample-dormitory",
    isSample: true,
    title: "A new semester, a shared beginning",
    date: "2026-06-20",
    category: "Dormitory life",
    summary:
      "Sample story: students settle into shared study routines and exchange ideas for the semester ahead. Replace this preview with a real update from the dormitory.",
    image: {
      src: "/assets/images/yad-6.webp",
      alt: "YAD community photograph used to illustrate a sample story",
    },
  },
  {
    id: "sample-digital",
    isSample: true,
    title: "Building confidence with digital skills",
    date: "2026-06-12",
    category: "Digital literacy",
    summary:
      "Sample story: a practical learning session introduces students to computer skills and teamwork. Replace this preview with a verified program update.",
    image: {
      src: "/assets/images/donation-classroom.webp",
      alt: "Classroom photograph used to illustrate a sample digital literacy story",
    },
  },
  {
    id: "sample-community",
    isSample: true,
    title: "Learning and sharing in the community",
    date: "2026-06-05",
    category: "Community education",
    summary:
      "Sample story: volunteers and students come together for reading, creative activities and a shared meal. Replace this preview with a real community story.",
    image: {
      src: "/assets/images/yad-5.webp",
      alt: "YAD community photograph used to illustrate a sample community story",
    },
  },
];

// Province keys match the boundary names in public/assets/data/cambodia.topo.json.
// Replace the example breakdown and its source together before publishing verified figures.
export const PROVINCE_REPORTING = {
  isSample: true,
  period: "January–June 2026",
  source: "Illustrative province breakdown",
  provinces: [
    {
      boundary: "Phnom Penh",
      name: "Phnom Penh",
      children: 240,
      activity: "Community education",
      detail: "English lessons and reading activities for community children.",
    },
    {
      boundary: "Siemréab",
      name: "Siem Reap",
      children: 160,
      activity: "Digital literacy",
      detail: "Computer practice and introductory digital skills sessions.",
    },
    {
      boundary: "Batdâmbâng",
      name: "Battambang",
      children: 140,
      activity: "Nutrition support",
      detail: "Shared meals alongside activities on hygiene and healthy living.",
    },
    {
      boundary: "Kâmpóng Cham",
      name: "Kampong Cham",
      children: 100,
      activity: "Learning materials",
      detail: "School supplies and learning materials for community classes.",
    },
  ],
};
