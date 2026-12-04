import type { MaterialIcon } from "./material-icons";
import type { ProgramPhoto } from "./programs";
import { PUBLIC_PHOTOS } from "./public-photos";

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
  /** A short label for scanning. The brochure's own words follow in `text`. */
  title: string;
  text: string;
  /** The page that shows this commitment at work, when one program clearly carries it. */
  link?: { href: string; label: string };
}

export interface MissionPillar {
  id: string;
  title: string;
  /** Which way this part of the mission moves young people, for the mission loop. */
  direction: string;
  accent: "forest" | "saffron";
  commitments: MissionCommitment[];
  photo: ProgramPhoto;
}

/**
 * YAD's mission statement, worded from Brochure A ("Our Mission Statement"). Links point to the
 * program the brochure describes doing the same work. The financial support commitment has no
 * matching program, so it has no link until the owner names one.
 */
export const MISSION_PILLARS: MissionPillar[] = [
  {
    id: "access",
    title: "Expanding educational access & innovation",
    direction: "Access to education",
    accent: "forest",
    photo: PUBLIC_PHOTOS.dormitoryTraining,
    commitments: [
      {
        icon: "devices",
        title: "Digital access",
        text: "Facilitate broad access to education for Cambodian youth through technological innovation and digital solutions.",
        link: { href: "/programs/digital-literacy", label: "Digital Innovation & IT Literacy" },
      },
      {
        icon: "volunteer_activism",
        title: "Removing educational barriers",
        text: "Remove educational barriers through targeted support programs and resources.",
        link: { href: "/programs", label: "Our programs" },
      },
      {
        icon: "night_shelter",
        title: "University and a safe place to live",
        text: "Provide university education opportunities through scholarships, dormitory residential accommodation and comprehensive youth development training.",
        link: { href: "/programs/dytp", label: "Dormitory and Youth Training Program" },
      },
    ],
  },
  {
    id: "impact",
    title: "Building community impact & leadership",
    direction: "Serving our communities",
    accent: "saffron",
    photo: PUBLIC_PHOTOS.communityLesson,
    commitments: [
      {
        icon: "translate",
        title: "Holistic community education",
        text: "Support disadvantaged communities through holistic educational programs encompassing English language skills, digital literacy, health awareness and essential life skills.",
        link: {
          href: "/programs/community-education",
          label: "Community Children & Youth Education",
        },
      },
      {
        icon: "payments",
        title: "Sustainable financial support",
        text: "Implement sustainable financial support mechanisms for communities in need.",
      },
      {
        icon: "groups",
        title: "Service-learning",
        text: "Foster leadership development through our unique service-learning model, where dormitory residents serve as teaching assistants in poor local communities.",
        link: { href: "#service-learning", label: "How service-learning works" },
      },
      {
        icon: "diversity_3",
        title: "Leadership in practice",
        text: "Enable youth to develop practical leadership skills while gaining firsthand understanding of societal challenges.",
      },
    ],
  },
];
