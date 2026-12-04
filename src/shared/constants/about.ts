import type { MaterialIcon } from "./material-icons";

export const PURPOSES = [
  {
    icon: "school",
    title: "Education Access",
    desc: "Bridging the gap for underprivileged students through scholarships, learning materials, and accessible tutoring programs.",
  },
  {
    icon: "devices",
    title: "Digital Literacy",
    desc: "Equipping youth with the technological skills required to thrive in the modern economy and solve local challenges.",
  },
  {
    icon: "diversity_3",
    title: "Community Leadership",
    desc: "Dormitory residents build leadership skills by serving as teaching assistants in local communities.",
  },
];

/** YAD's vision, as Brochure A states it (docs/documents/CORE.md, "Our Vision"). */
export const VISION =
  "To transform and empower youth to become future leaders who drive positive change in society.";

export interface MissionCommitment {
  icon: MaterialIcon;
  text: string;
  /** The page that shows this commitment at work, when one program clearly carries it. */
  link?: { href: string; label: string };
}

/**
 * YAD's mission statement, worded from Brochure A ("Our Mission Statement"). Links point to the
 * program the brochure describes doing the same work. The financial support commitment has no
 * matching program, so it has no link until the owner names one.
 */
export const MISSION_PILLARS: {
  title: string;
  icon: MaterialIcon;
  commitments: MissionCommitment[];
}[] = [
  {
    title: "Expanding educational access & innovation",
    icon: "school",
    commitments: [
      {
        icon: "devices",
        text: "Facilitate broad access to education for Cambodian youth through technological innovation and digital solutions.",
        link: { href: "/programs/digital-literacy", label: "Digital Innovation & IT Literacy" },
      },
      {
        icon: "volunteer_activism",
        text: "Remove educational barriers through targeted support programs and resources.",
        link: { href: "/programs", label: "Our programs" },
      },
      {
        icon: "night_shelter",
        text: "Provide university education opportunities through scholarships, dormitory residential accommodation and comprehensive youth development training.",
        link: { href: "/programs/dytp", label: "Dormitory and Youth Training Program" },
      },
    ],
  },
  {
    title: "Building community impact & leadership",
    icon: "diversity_3",
    commitments: [
      {
        icon: "translate",
        text: "Support disadvantaged communities through holistic educational programs encompassing English language skills, digital literacy, health awareness and essential life skills.",
        link: {
          href: "/programs/community-education",
          label: "Community Children & Youth Education",
        },
      },
      {
        icon: "payments",
        text: "Implement sustainable financial support mechanisms for communities in need.",
      },
      {
        icon: "groups",
        text: "Foster leadership development through our unique service-learning model, where dormitory residents serve as teaching assistants in poor local communities.",
        link: { href: "#service-learning", label: "The service-learning model" },
      },
      {
        icon: "school",
        text: "Enable youth to develop practical leadership skills while gaining firsthand understanding of societal challenges.",
      },
    ],
  },
];
