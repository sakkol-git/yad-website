import { z } from "zod";

/**
 * How a form reports a change to one image, as a hidden field value:
 *   ""                    keep the current image
 *   "remove"              remove it
 *   "uploading"           a file is still being sent (blocks saving)
 *   "upload:<path>"       use this pending upload
 *   "asset:<id>"          use this media library image
 */
export const imageChangeField = z
  .string()
  .optional()
  .transform((v) => v ?? "")
  .refine((v) => v !== "uploading", "Wait for the upload to finish.")
  .refine(
    (v) =>
      v === "" ||
      v === "remove" ||
      /^upload:incoming\/[a-z]+\/[0-9a-f-]+\/[0-9a-f-]+$/.test(v) ||
      (v.startsWith("asset:") && ASSET_ID.test(v.slice(6))),
    "Choose the file again.",
  )
  .transform(
    (v): ImageChange =>
      v === ""
        ? { type: "keep" }
        : v === "remove"
          ? { type: "remove" }
          : v.startsWith("asset:")
            ? { type: "asset", id: v.slice(6) }
            : { type: "upload", path: v.slice(7) },
  );

export type ImageChange =
  | { type: "keep" }
  | { type: "remove" }
  | { type: "upload"; path: string }
  | { type: "asset"; id: string };

const ASSET_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const altText = z.string().trim().max(200, "Keep the description under 200 characters").default("");

const photoItem = z.union([
  z.object({ url: z.string().url(), alt: altText }),
  z.object({
    upload: z.string().regex(/^incoming\/[a-z]+\/[0-9a-f-]+\/[0-9a-f-]+$/),
    alt: altText,
  }),
  z.object({ asset: z.string().regex(ASSET_ID), alt: altText }),
  z.object({ uploading: z.literal(true) }),
]);

export type PhotoItem =
  | { url: string; alt: string }
  | { upload: string; alt: string }
  | { asset: string; alt: string };

/** An ordered photo list sent as JSON in one hidden field; the first is the main photo. */
export function photoListField(max: number) {
  return z
    .string()
    .optional()
    .transform((value, ctx) => {
      try {
        return value ? (JSON.parse(value) as unknown) : [];
      } catch {
        ctx.addIssue({ code: "custom", message: "The photo list couldn't be read." });
        return z.NEVER;
      }
    })
    .pipe(z.array(photoItem).max(max, `Add up to ${max} photos.`))
    .refine(
      (items) => items.every((item) => !("uploading" in item)),
      "Wait for the upload to finish.",
    )
    .transform((items) => items as PhotoItem[]);
}

/** A stored photo. */
export interface StoredPhoto {
  url: string;
  alt: string;
  /** Pixel size, recorded for uploads; missing for older linked photos. */
  width?: number;
  height?: number;
}

/** Reads a stored photo list defensively: anything malformed is dropped. */
export function readPhotos(value: unknown): StoredPhoto[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (p): p is { url: string; alt?: unknown; width?: unknown; height?: unknown } =>
        typeof p?.url === "string" && !!p.url,
    )
    .map((p) => {
      const photo: StoredPhoto = { url: p.url, alt: typeof p.alt === "string" ? p.alt : "" };
      if (Number.isInteger(p.width) && Number.isInteger(p.height)) {
        photo.width = p.width as number;
        photo.height = p.height as number;
      }
      return photo;
    });
}
