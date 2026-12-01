import type { StaticImageData } from "next/image";
import type { PaperTone } from "@/shared/components/editorial";
import type { MaterialIcon } from "./material-icons";
import certificates from "../../../public/assets/images/yad-4.webp";
import handsInCircle from "../../../public/assets/images/yad-2.webp";
import supplies from "../../../public/assets/images/yad-5.webp";
import childrenTogether from "../../../public/assets/images/yad-6.webp";

/**
 * YAD's programs, worded from the official brochures (docs/documents/CORE.md). The homepage,
 * /programs and every program page read from here, so names and descriptions stay the same.
 */

export interface ProgramPhoto {
  src: StaticImageData;
  alt: string;
}

/**
 * Temporary photos until YAD supplies 4–6 per program. They are general YAD photos, not photos
 * of the program they appear beside, so their descriptions say only what is visible.
 * Replace them here; every page picks them up.
 */
export const PROGRAM_PHOTOS = {
  certificates: {
    src: certificates,
    alt: "Young people smiling with certificates, balloons and heart-shaped hand gestures",
  },
  handsInCircle: {
    src: handsInCircle,
    alt: "Children and a volunteer join hands in the middle of a circle, seen from above",
  },
  supplies: {
    src: supplies,
    alt: "Two young women and a man laughing beside a boy who holds a bag of supplies",
  },
  childrenTogether: {
    src: childrenTogether,
    alt: "Children and young adults standing side by side, smiling at the camera",
  },
} satisfies Record<string, ProgramPhoto>;

export type ProgramSlug =
  | "dytp"
  | "digital-literacy"
  | "community-education"
  | "porridge-nutrition";

export interface ProgramItem {
  icon: MaterialIcon;
  text: string;
}

export interface Program {
  slug: ProgramSlug;
  href: `/programs/${ProgramSlug}`;
  /** "01"–"03" for the three objectives; empty for the other initiative. */
  number: string;
  /** How the brochure introduces it. */
  label: string;
  /** The brochure's full name. */
  officialName: string;
  title: string;
  /** The title split around the words that carry the hand-drawn mark. */
  titleParts: [before: string, marked: string, after: string];
  short: string;
  audience: string;
  icon: MaterialIcon;
  tone: PaperTone;
  /** One sentence for cards and page introductions. */
  summary: string;
  /** The brochure's description, lightly normalised. */
  story: string[];
  /** What participants receive, for lists and icon rows. */
  offers: ProgramItem[];
  /** A figure the brochure states, labelled as the brochure's account. */
  figure?: { value: string; unit: string; label: string };
  photo: ProgramPhoto;
  gallery: ProgramPhoto[];
}

export const PROGRAMS: Program[] = [
  {
    slug: "dytp",
    href: "/programs/dytp",
    number: "01",
    label: "Objective 1",
    officialName: "Dormitory and Youth Training Program (DYTP)",
    title: "Dormitory and Youth Training Program",
    titleParts: ["Dormitory and Youth Training Program (", "DYTP", ")"],
    short: "DYTP",
    audience: "University students",
    icon: "apartment",
    tone: "forest",
    summary:
      "Safe, affordable housing, academic resources and leadership training for rural students pursuing higher education in Phnom Penh.",
    story: [
      "Our DYTP supports rural, talented, financially challenged youth, especially young women, in pursuing higher education in Phnom Penh. The program offers safe, affordable housing with trained staff and secure facilities, creating a stable environment for academic success.",
      "It combines better living spaces with essential academic resources, such as internet access, a computer lab and a library, while also fostering community service. Dorm residents and youth also receive soft/life skills training, equipping them with the tools needed for personal growth and future career opportunities.",
    ],
    offers: [
      { icon: "night_shelter", text: "Safe, affordable housing" },
      { icon: "wifi", text: "Internet access" },
      { icon: "computer", text: "A computer lab" },
      { icon: "local_library", text: "A library" },
    ],
    figure: {
      value: "25",
      unit: "university students",
      label: "first-generation university students in safe housing, as described in YAD’s brochure",
    },
    photo: PROGRAM_PHOTOS.certificates,
    gallery: [PROGRAM_PHOTOS.childrenTogether, PROGRAM_PHOTOS.handsInCircle],
  },
  {
    slug: "digital-literacy",
    href: "/programs/digital-literacy",
    number: "02",
    label: "Objective 2",
    officialName: "Empowering Youth Through Digital Innovation & IT Literacy/Skills",
    title: "Digital Innovation & IT Literacy",
    titleParts: ["Digital Innovation & ", "IT Literacy", ""],
    short: "Digital",
    audience: "High school students",
    icon: "computer",
    tone: "butter",
    summary:
      "Computer access, literacy, mentorship and life skills for high school students, particularly grades 10–12.",
    story: [
      "This initiative aims to improve IT education access and bridge the gap between urban and rural students. The program supports high school students, particularly grades 10–12, by providing access to digital tools like computer labs for a computer literacy program, along with leadership and soft/life skills training and mentorship.",
      "The initiative promotes equal opportunities in education. This inclusive approach combines technology, community engagement and personal guidance, empowering students to succeed academically and contribute to long-term social and capable human resources.",
    ],
    offers: [
      { icon: "computer", text: "Computer labs for a computer literacy program" },
      { icon: "groups", text: "Leadership and soft/life skills training" },
      { icon: "handshake", text: "Mentorship" },
    ],
    photo: PROGRAM_PHOTOS.certificates,
    gallery: [PROGRAM_PHOTOS.handsInCircle, PROGRAM_PHOTOS.childrenTogether],
  },
  {
    slug: "community-education",
    href: "/programs/community-education",
    number: "03",
    label: "Objective 3",
    officialName: "Community Children & Youth Education and Enrichment Initiative",
    title: "Community Children & Youth Education",
    titleParts: ["Community Children & ", "Youth Education", ""],
    short: "Community",
    audience: "Community children & youth",
    icon: "diversity_3",
    tone: "sky",
    summary:
      "English, computer classes, library activities, health education and recreation for children and youth in Phnom Penh.",
    story: [
      "In each of the areas we serve, we provide infrastructure and programming designed to educate and protect Phnom Penh’s most vulnerable community children and youth.",
    ],
    offers: [
      { icon: "restaurant", text: "Food donation" },
      { icon: "translate", text: "English classes" },
      { icon: "computer", text: "Computer classes" },
      { icon: "local_library", text: "Library & school trips" },
      { icon: "palette", text: "Art & crafts class" },
      { icon: "clean_hands", text: "Basic health & hygiene" },
      { icon: "family_restroom", text: "Parent engagement & teaching and support" },
      { icon: "sports_soccer", text: "Sport and recreation for children and youth" },
    ],
    figure: {
      value: "500+",
      unit: "children",
      label:
        "children in poor slum communities with educational opportunities, as described in YAD’s brochure",
    },
    photo: PROGRAM_PHOTOS.handsInCircle,
    gallery: [PROGRAM_PHOTOS.childrenTogether, PROGRAM_PHOTOS.supplies],
  },
  {
    slug: "porridge-nutrition",
    href: "/programs/porridge-nutrition",
    number: "",
    label: "Other initiative",
    officialName: "Porridge & Nutrition Support Program",
    title: "Porridge & Nutrition Support Program",
    titleParts: ["Porridge & ", "Nutrition Support", " Program"],
    short: "Porridge",
    audience: "Community children",
    icon: "soup_kitchen",
    tone: "paper",
    summary:
      "Enriched meals, hygiene and reading activities, and community cleanup for community children.",
    story: [
      "Our YAD team and partners cook enriched porridge once or twice monthly for 80 to 150 community children each time, with many different vegetables, chicken, pork and other ingredients, to provide the children with the nutritional elements they need to be healthy.",
      "The program is not just about porridge: we also cook other food like fried noodles, curry and bread. We also teach hygiene, ethics and reading, so children understand the importance of healthy living. Finally, we lead a community cleanup to practise and promote a culture of keeping the environment and communities clean.",
    ],
    offers: [
      { icon: "soup_kitchen", text: "Enriched porridge with vegetables and meat" },
      { icon: "restaurant", text: "Fried noodles, curry, bread and more" },
      { icon: "auto_stories", text: "Hygiene, ethics and reading" },
      { icon: "cleaning_services", text: "Community cleanup" },
    ],
    figure: {
      value: "80–150",
      unit: "children each time",
      label:
        "community children at each porridge meal, once or twice monthly, as described in YAD’s brochure",
    },
    photo: PROGRAM_PHOTOS.supplies,
    gallery: [PROGRAM_PHOTOS.handsInCircle, PROGRAM_PHOTOS.childrenTogether],
  },
];

/** The three objectives (the brochure lists Porridge separately as another initiative). */
export const CORE_PROGRAMS = PROGRAMS.filter((program) => program.number);

export function getProgram(slug: string) {
  return PROGRAMS.find((program) => program.slug === slug);
}

/** YAD's core values, ACTIONS, from the brochure. */
export const CORE_VALUES = [
  {
    letter: "A",
    name: "Aspiration",
    text: "Setting high aspirations for personal and collective goals.",
  },
  {
    letter: "C",
    name: "Collaboration",
    text: "Working together, sharing ideas and supporting each other.",
  },
  {
    letter: "T",
    name: "Thoughtfulness",
    text: "Letting care and empathy guide interactions and choices.",
  },
  { letter: "I", name: "Integrity", text: "Honesty, responsibility and ethical behaviour." },
  { letter: "O", name: "Opportunity", text: "Access to education, resources and experiences." },
  { letter: "N", name: "Nurturing", text: "Guidance, mentorship and encouragement." },
  {
    letter: "S",
    name: "Sustainability",
    text: "Giving back and helping solve societal challenges.",
  },
] as const;
