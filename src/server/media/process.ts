import sharp, { type Metadata, type Sharp } from "sharp";
import type { MediaPreset } from "@/shared/constants/media";
import { UserFacingError } from "../errors";

export type DetectedType =
  | "image/jpeg"
  | "image/png"
  | "image/webp"
  | "image/avif"
  | "application/pdf";

/** The file's real type from its first bytes; the name and declared type are not trusted. */
export function detectType(bytes: Uint8Array): DetectedType | null {
  const ascii = (from: number, to: number) => String.fromCharCode(...bytes.subarray(from, to));
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (ascii(0, 8) === "\x89PNG\r\n\x1a\n") return "image/png";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp";
  if (ascii(4, 8) === "ftyp" && ["avif", "avis"].includes(ascii(8, 12))) return "image/avif";
  if (ascii(0, 5) === "%PDF-") return "application/pdf";
  return null;
}

interface PresetRules {
  width: number;
  height?: number;
  fit: "cover" | "inside";
  minSide: number;
  quality: number;
}

const PRESETS: Record<Exclude<MediaPreset, "pdf">, PresetRules> = {
  // Square, cropped around the most interesting area (usually the face).
  portrait: { width: 1000, height: 1000, fit: "cover", minSide: 200, quality: 80 },
  // Story photos: the whole picture, so group photos aren't cut. Cards crop on display.
  photo: { width: 1600, height: 1600, fit: "inside", minSide: 200, quality: 80 },
  // Logos keep their whole shape and transparency.
  logo: { width: 600, height: 600, fit: "inside", minSide: 64, quality: 90 },
  wide: { width: 1920, fit: "inside", minSide: 400, quality: 80 },
  room: { width: 1600, fit: "inside", minSide: 400, quality: 80 },
};

/** Refuses images that would take too much memory to decode ("decompression bombs"). */
const MAX_INPUT_PIXELS = 50_000_000;

/**
 * Turns an uploaded image into a safe, web-sized WebP: upright, resized, and with all metadata
 * (camera, date and GPS location) removed, which matters for photos of young people.
 */
export async function processImage(input: Uint8Array, preset: Exclude<MediaPreset, "pdf">) {
  const rules = PRESETS[preset];
  const type = detectType(input);
  if (!type || type === "application/pdf") {
    throw new UserFacingError("This file isn't a JPEG, PNG, WebP or AVIF image.");
  }

  let image: Sharp;
  let meta: Metadata;
  try {
    image = sharp(input, { limitInputPixels: MAX_INPUT_PIXELS, failOn: "error" });
    meta = await image.metadata();
  } catch {
    throw new UserFacingError("This image couldn't be read. Try saving it again or use another.");
  }
  if ((meta.pages ?? 1) > 1) throw new UserFacingError("Animated images aren't supported.");
  const width = meta.autoOrient?.width ?? meta.width ?? 0;
  const height = meta.autoOrient?.height ?? meta.height ?? 0;
  if (Math.min(width, height) < rules.minSide) {
    throw new UserFacingError(
      `This image is too small. Use one at least ${rules.minSide} pixels on each side.`,
    );
  }

  const output = await image
    .rotate() // applies the camera orientation; metadata is not copied to the output
    .resize(
      rules.fit === "cover"
        ? {
            // Square crop at the largest size the photo allows, never enlarged.
            width: Math.min(rules.width, width, height),
            height: Math.min(rules.width, width, height),
            fit: "cover",
            position: sharp.strategy.attention,
          }
        : { width: rules.width, height: rules.height, fit: "inside", withoutEnlargement: true },
    )
    .webp({ quality: rules.quality, alphaQuality: 100 })
    .toBuffer({ resolveWithObject: true });

  return { buffer: output.data, width: output.info.width, height: output.info.height };
}

/** Accepts a PDF only when its contents say it is one. */
export function checkPdf(input: Uint8Array) {
  if (detectType(input) !== "application/pdf") throw new UserFacingError("This file isn't a PDF.");
  return input;
}
