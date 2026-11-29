"use client";

import { Fragment, useRef, useState } from "react";
import Image from "next/image";
import { buildStory, type StoryPhoto } from "@/shared/lib/story";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/shared/components/ui/Dialog";
import { cn } from "@/shared/lib/utils";

interface PhotoStoryProps {
  text: string;
  photos: StoryPhoto[];
  /** Used when a photo has no description. */
  name: string;
  lang: "en" | "km";
  firstShownElsewhere?: boolean;
}

const FALLBACK = { width: 1200, height: 900 };

/**
 * A long story with photos placed through it: beside the text on wider screens (alternating
 * right and left), full width between paragraphs on phones. Selecting a photo shows it larger.
 */
export function PhotoStory({ text, photos, name, lang, firstShownElsewhere }: PhotoStoryProps) {
  const [open, setOpen] = useState<StoryPhoto | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const blocks = buildStory(text, photos, { firstShownElsewhere });
  const describe = (photo: StoryPhoto) => photo.alt || `Photo of ${name}`;

  const photoButton = (photo: StoryPhoto, className: string, sizes: string) => (
    <button
      type="button"
      onClick={(event) => {
        opener.current = event.currentTarget;
        setOpen(photo);
      }}
      aria-label={`View larger: ${describe(photo)}`}
      className={cn(
        "group block overflow-hidden rounded-md border border-outline-variant/30 bg-surface p-2.5 shadow-[0_18px_40px_-20px_rgb(17_20_19/0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background",
        className,
      )}
    >
      <Image
        src={photo.url}
        alt={describe(photo)}
        width={photo.width ?? FALLBACK.width}
        height={photo.height ?? FALLBACK.height}
        sizes={sizes}
        className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </button>
  );

  return (
    <>
      <div
        lang={lang}
        className={cn(
          // Same width as the portrait and vision cards above, with room for photos beside the text.
          "mx-auto flow-root w-full max-w-5xl [overflow-wrap:anywhere] text-[17px] font-normal text-on-surface",
          lang === "km" ? "leading-loose" : "leading-[1.8]",
        )}
        style={{ fontFamily: lang === "km" ? "var(--font-kantumruy-pro)" : undefined }}
      >
        {blocks.map((block, index) => {
          if (block.type === "text") {
            const isFirst = index === blocks.findIndex((b) => b.type === "text");
            return (
              <p
                key={index}
                className={cn("mb-6 whitespace-pre-line", isFirst && "text-lg md:text-xl")}
              >
                {block.text}
              </p>
            );
          }
          if (block.type === "gallery") {
            return (
              <Fragment key={index}>
                <div aria-hidden="true" className="clear-both" />
                <ul
                  className={cn(
                    "mb-8 grid grid-cols-2 gap-3 md:gap-4",
                    block.photos.length >= 3 && "md:grid-cols-3",
                  )}
                >
                  {block.photos.map(({ photo, number }) => (
                    <li key={number}>
                      {photoButton(
                        photo,
                        "w-full aspect-[4/3] [&_img]:h-full [&_img]:object-cover",
                        "(max-width: 768px) 50vw, 504px",
                      )}
                    </li>
                  ))}
                </ul>
              </Fragment>
            );
          }
          return (
            <Fragment key={index}>
              {/* Ends the previous photo's wrap, so this photo starts level with the next paragraph. */}
              <div aria-hidden="true" className="md:clear-both" />
              <figure
                className={cn(
                  "mb-6 md:mb-4 md:w-[45%]",
                  block.side === "right" ? "md:float-right md:ml-8" : "md:float-left md:mr-8",
                )}
              >
                {photoButton(block.photo, "w-full", "(max-width: 768px) 100vw, 460px")}
              </figure>
            </Fragment>
          );
        })}
      </div>

      <Dialog open={!!open} onOpenChange={(next) => !next && setOpen(null)}>
        <DialogContent
          size="lg"
          onCloseAutoFocus={(event) => {
            // Return keyboard focus to the photo that was opened.
            event.preventDefault();
            opener.current?.focus();
          }}
        >
          {open && (
            <div className="space-y-3 p-4 pt-14">
              <DialogTitle className="sr-only">Larger photo</DialogTitle>
              <Image
                src={open.url}
                alt={describe(open)}
                width={open.width ?? FALLBACK.width}
                height={open.height ?? FALLBACK.height}
                sizes="(max-width: 768px) 100vw, 720px"
                className="mx-auto h-auto max-h-[75vh] w-auto rounded-md object-contain"
              />
              <DialogDescription
                className={open.alt ? "text-sm text-on-surface-variant" : "sr-only"}
              >
                {describe(open)}
              </DialogDescription>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
