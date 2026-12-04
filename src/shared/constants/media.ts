/**
 * What each staff form may upload. Shared by the browser (to reject files early) and the server
 * (which checks again, because the browser can be bypassed).
 */
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"] as const;
export const PDF_TYPES = ["application/pdf"] as const;

const MB = 1024 * 1024;

export type MediaPreset = "portrait" | "photo" | "logo" | "wide" | "room" | "pdf";

export const MEDIA_KINDS = {
  member: { role: "manager", preset: "photo", types: IMAGE_TYPES, maxBytes: 15 * MB },
  donor: { role: "admin", preset: "portrait", types: IMAGE_TYPES, maxBytes: 15 * MB },
  partner: { role: "manager", preset: "logo", types: IMAGE_TYPES, maxBytes: 15 * MB },
  event: { role: "manager", preset: "wide", types: IMAGE_TYPES, maxBytes: 15 * MB },
  program: { role: "manager", preset: "wide", types: IMAGE_TYPES, maxBytes: 15 * MB },
  room: { role: "admin", preset: "room", types: IMAGE_TYPES, maxBytes: 15 * MB },
  /** Library uploads that aren't tied to one kind of record: programs, centers, general. */
  library: { role: "manager", preset: "photo", types: IMAGE_TYPES, maxBytes: 15 * MB },
  report: { role: "admin", preset: "pdf", types: PDF_TYPES, maxBytes: 20 * MB },
} as const satisfies Record<
  string,
  { role: "admin" | "manager"; preset: MediaPreset; types: readonly string[]; maxBytes: number }
>;

export type MediaKind = keyof typeof MEDIA_KINDS;
export const MEDIA_KIND_NAMES = Object.keys(MEDIA_KINDS) as MediaKind[];
/** Kinds that produce images (everything except report PDFs). */
export type ImageKind = Exclude<MediaKind, "report">;

/** Most photos a single record can hold. */
export const PHOTO_LIMITS = { member: 5, room: 6 } as const;

/** Explains a file the browser can reject before uploading, or returns null. */
export function checkFileForKind(kind: MediaKind, file: { type: string; size: number }) {
  const rules = MEDIA_KINDS[kind];
  if (!(rules.types as readonly string[]).includes(file.type)) {
    return rules.preset === "pdf"
      ? "Choose a PDF file."
      : "Choose a JPEG, PNG, WebP or AVIF image.";
  }
  if (file.size > rules.maxBytes) {
    return `Choose a file under ${Math.round(rules.maxBytes / MB)} MB.`;
  }
  return null;
}

/**
 * Media library image types. The core programs and community centers follow
 * `src/shared/constants/programs.ts` and `centers.ts`; the database accepts exactly these values
 * (migration 20261204000000_media_library.sql). `kind` decides who may manage the type and how an
 * upload is processed.
 */
export const MEDIA_CATEGORIES = [
  {
    value: "program-dytp",
    label: "Dormitory and Youth Training Program",
    group: "Core programs",
    kind: "library",
  },
  {
    value: "program-digital-literacy",
    label: "Digital Innovation & IT Literacy",
    group: "Core programs",
    kind: "library",
  },
  {
    value: "program-community-education",
    label: "Community Children & Youth Education",
    group: "Core programs",
    kind: "library",
  },
  {
    value: "program-porridge-nutrition",
    label: "Porridge & Nutrition Support Program",
    group: "Core programs",
    kind: "library",
  },
  {
    value: "center-ponlok-tompeang",
    label: "Ponlok Tompeang Center",
    group: "Community centers",
    kind: "library",
  },
  {
    value: "center-ylc-7ng",
    label: "YLC New Center (7NG)",
    group: "Community centers",
    kind: "library",
  },
  { value: "member", label: "Member photo", group: "Records", kind: "member" },
  { value: "donor", label: "Donor portrait", group: "Records", kind: "donor" },
  { value: "partner", label: "Partner logo", group: "Records", kind: "partner" },
  { value: "event", label: "Event image", group: "Records", kind: "event" },
  { value: "program", label: "Program record image", group: "Records", kind: "program" },
  { value: "room", label: "Room photo", group: "Records", kind: "room" },
  { value: "general", label: "General", group: "Other", kind: "library" },
] as const satisfies readonly { value: string; label: string; group: string; kind: ImageKind }[];

export type MediaCategory = (typeof MEDIA_CATEGORIES)[number]["value"];
export const MEDIA_CATEGORY_VALUES = MEDIA_CATEGORIES.map((c) => c.value) as [
  MediaCategory,
  ...MediaCategory[],
];

export function isMediaCategory(value: unknown): value is MediaCategory {
  return typeof value === "string" && (MEDIA_CATEGORY_VALUES as string[]).includes(value);
}

export function categoryInfo(category: MediaCategory) {
  return MEDIA_CATEGORIES.find((c) => c.value === category)!;
}

/** The label staff see; unknown values (from an older database) show as they are. */
export function categoryLabel(category: string) {
  return isMediaCategory(category) ? categoryInfo(category).label : category;
}

/** Who may upload, rename, retype or replace images of this type. */
export function categoryRole(category: MediaCategory) {
  return MEDIA_KINDS[categoryInfo(category).kind].role;
}

/** Whether a staff role may manage images of this type. Deleting is admin-only regardless. */
export function canManageCategory(role: string | null | undefined, category: MediaCategory) {
  if (role === "admin") return true;
  return role === "manager" && categoryRole(category) === "manager";
}

/** The type a form's own upload is filed under. */
export function categoryForKind(kind: ImageKind): MediaCategory {
  return kind === "library" ? "general" : kind;
}

/** Turns a file name into a starting library name: "IMG_2041 copy.jpg" → "IMG 2041 copy". */
export function nameFromFileName(fileName: string) {
  const base = fileName
    .replace(/\.[^.]+$/, "")
    .replace(/[_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return (base || "Image").slice(0, 120);
}

export const MEDIA_NAME_MAX = 120;

/** One line for staff on what can be uploaded. */
export const MEDIA_LIMITS_TEXT =
  "JPEG, PNG, WebP or AVIF up to 15 MB; each is resized and saved as WebP.";
