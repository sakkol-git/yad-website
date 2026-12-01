import type { PaperTone } from "@/shared/components/editorial";
import type { MaterialIcon } from "./material-icons";
import { PROGRAM_PHOTOS, type ProgramItem, type ProgramPhoto } from "./programs";

/**
 * YAD's community centers. The two center names come from the project owner, and the details
 * from the earlier Ponlok Tompeang page. At the owner's request, both centers use the same details
 * for now, with different general YAD photos for the building UI. Give a center its own values
 * when they are known. A fact without a value shows as "To be confirmed"; do not fill one in
 * without YAD's confirmation.
 * The overview and both center pages read from here.
 */

export type CenterSlug = "ponlok-tompeang" | "ylc-7ng";

export interface CenterFact {
  icon: MaterialIcon;
  label: string;
  value?: string;
}

export interface Center {
  slug: CenterSlug;
  href: `/community-centers/${CenterSlug}`;
  number: string;
  label: string;
  name: string;
  /** The name split around the words that carry the hand-drawn mark. */
  nameParts: [before: string, marked: string, after: string];
  short: string;
  tone: PaperTone;
  summary: string;
  story: string[];
  /** What is known to happen there; empty until confirmed. */
  highlights: ProgramItem[];
  facts: CenterFact[];
  /** Temporary general YAD photos, not photos of this center. */
  photo: ProgramPhoto;
  /** Photos for the page; empty shows "photo coming soon" frames. */
  gallery: ProgramPhoto[];
}

/** Temporary general YAD photos, not photos of either center. */
const SHARED_PHOTOS = [
  PROGRAM_PHOTOS.handsInCircle,
  PROGRAM_PHOTOS.childrenTogether,
  PROGRAM_PHOTOS.supplies,
];

/** What both centers show until each has its own details. */
function sharedDetails(name: string) {
  return {
    summary:
      "YAD dormitory residents teach math, English and computer skills, and YAD supports community meals and learning materials.",
    story: [
      `YAD dormitory residents teach children at ${name}, helping them practice math, English and computer skills.`,
      "YAD regularly provides food and supplies for lessons at the center. This support often arrives monthly. Children at the center also take part in the Porridge & Nutrition Support Program and other community events supported by YAD.",
    ],
    highlights: [
      { icon: "calculate", text: "Math" },
      { icon: "translate", text: "English" },
      { icon: "computer", text: "Computer skills" },
      { icon: "restaurant", text: "Food and learning materials" },
      { icon: "groups", text: "Community events" },
    ],
    facts: [
      { icon: "school", label: "Lessons", value: "Math, English and computer skills" },
      { icon: "group", label: "Teaching support", value: "YAD dormitory residents" },
      {
        icon: "restaurant",
        label: "YAD support",
        value: "Food and lesson supplies, often monthly",
      },
      { icon: "location_on", label: "Location" },
      { icon: "schedule", label: "Class days and times" },
      { icon: "diversity_3", label: "Children at the center" },
    ],
    gallery: SHARED_PHOTOS,
  } satisfies Partial<Center>;
}

export const CENTERS: Center[] = [
  {
    slug: "ponlok-tompeang",
    href: "/community-centers/ponlok-tompeang",
    number: "01",
    label: "Community center",
    name: "Ponlok Tompeang Center",
    nameParts: ["", "Ponlok Tompeang", " Center"],
    short: "PTC",
    tone: "forest",
    ...sharedDetails("Ponlok Tompeang Center"),
    photo: PROGRAM_PHOTOS.handsInCircle,
  },
  {
    slug: "ylc-7ng",
    href: "/community-centers/ylc-7ng",
    number: "02",
    label: "New community center",
    name: "YLC New Center (7NG)",
    nameParts: ["YLC ", "New Center", " (7NG)"],
    short: "YLC",
    tone: "butter",
    ...sharedDetails("YLC New Center (7NG)"),
    photo: PROGRAM_PHOTOS.childrenTogether,
  },
];

export function getCenter(slug: string) {
  return CENTERS.find((center) => center.slug === slug);
}

export type ActivityGroup = "learn" | "play" | "care";

/** The brochure's community center activities, grouped for the activity finder. */
export const CENTER_ACTIVITIES: (ProgramItem & { group: ActivityGroup })[] = [
  { icon: "translate", text: "English classes", group: "learn" },
  { icon: "computer", text: "Computer classes", group: "learn" },
  { icon: "local_library", text: "Library & school trips", group: "learn" },
  { icon: "palette", text: "Art & crafts class", group: "play" },
  { icon: "sports_soccer", text: "Sport and recreation for children and youth", group: "play" },
  { icon: "restaurant", text: "Food donation", group: "care" },
  { icon: "clean_hands", text: "Basic health & hygiene", group: "care" },
  { icon: "family_restroom", text: "Parent engagement & teaching and support", group: "care" },
];
