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
  report: { role: "admin", preset: "pdf", types: PDF_TYPES, maxBytes: 20 * MB },
} as const satisfies Record<
  string,
  { role: "admin" | "manager"; preset: MediaPreset; types: readonly string[]; maxBytes: number }
>;

export type MediaKind = keyof typeof MEDIA_KINDS;
export const MEDIA_KIND_NAMES = Object.keys(MEDIA_KINDS) as MediaKind[];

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
