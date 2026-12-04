import Image, { type StaticImageData } from "next/image";
import { cn } from "@/shared/lib/utils";

/**
 * A photograph shown as a printed, taped photo with an optional handwritten-style caption.
 * The image keeps a fixed ratio so uploaded photos of any shape fit.
 *
 * Prints are upright by default. Galleries, albums and photo pairs stay upright; pass `tilt` only
 * for a standalone editorial photo that has room around it.
 */
export function PhotoPrint({
  src,
  alt,
  caption,
  ratio = "aspect-[4/5]",
  sizes,
  preload = false,
  tilt = "none",
  tape = true,
  className,
}: {
  src: string | StaticImageData;
  alt: string;
  caption?: string;
  ratio?: string;
  sizes: string;
  preload?: boolean;
  tilt?: "left" | "right" | "none";
  tape?: boolean;
  className?: string;
}) {
  const placeholder = typeof src === "object" && "blurDataURL" in src ? "blur" : "empty";
  return (
    <figure
      className={cn(
        "relative rounded-md border border-outline-variant/30 bg-white p-2.5 shadow-[0_18px_40px_-18px_rgb(17_20_19/0.4)] sm:p-3",
        tilt === "left" && "md:-rotate-2",
        tilt === "right" && "md:rotate-2",
        className,
      )}
    >
      {tape && (
        <span
          aria-hidden="true"
          className="krama absolute -top-3 left-1/2 z-10 h-6 w-28 -translate-x-1/2 -rotate-3 opacity-90"
        />
      )}
      <div className={cn("relative overflow-hidden rounded-sm bg-primary", ratio)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          placeholder={placeholder}
          className="object-cover"
          {...(preload ? { preload: true } : {})}
        />
      </div>
      {caption && (
        <figcaption className="px-2 pb-1 pt-3 text-balance text-center font-[family-name:var(--font-playfair-display)] text-[clamp(0.8rem,1.4vw,1.15rem)] italic leading-snug text-on-surface">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
