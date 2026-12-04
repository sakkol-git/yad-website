import { PUBLIC_PHOTOS } from "./public-photos";
import type { PaperTone } from "@/shared/components/editorial";
import type { MaterialIcon } from "./material-icons";
import type { ProgramItem, ProgramPhoto } from "./programs";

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
  /** Community-program photo; individual center attribution is not supplied by the source. */
  photo: ProgramPhoto;
  gallery: ProgramPhoto[];
}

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
    photo: PUBLIC_PHOTOS.communityLesson,
    gallery: [
      PUBLIC_PHOTOS.communityTeaching,
      PUBLIC_PHOTOS.communityArt,
      PUBLIC_PHOTOS.nutritionChildren,
    ],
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
    photo: PUBLIC_PHOTOS.communityWorkshop,
    gallery: [
      PUBLIC_PHOTOS.communityDrawing,
      PUBLIC_PHOTOS.communityComputerLesson,
      PUBLIC_PHOTOS.communityDiscussion,
    ],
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
