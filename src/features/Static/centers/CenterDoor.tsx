"use client";

import Image from "next/image";
import { useState } from "react";
import type { Center } from "@/shared/constants/centers";
import { cn } from "@/shared/lib/utils";

const WALLS: Record<Center["tone"], string> = {
  forest: "bg-primary",
  butter: "bg-secondary-container",
  sky: "bg-tertiary-container",
  paper: "bg-surface border border-outline-variant/50",
};

/**
 * A center drawn as a small building with a krama awning, its short name on the sign and its
 * photo behind an arched door. The door stands ajar, swings open on hover, and the button opens
 * or closes it for touch and keyboard users. The photo is always partly visible.
 */
export function CenterDoor({
  center,
  preload = false,
  sizes = "(min-width: 1024px) 220px, 50vw",
}: {
  center: Center;
  preload?: boolean;
  sizes?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="group/door relative mx-auto w-full max-w-sm">
      {/* Awning */}
      <div
        aria-hidden="true"
        className="krama relative z-10 -mx-[5%] h-9 rounded-t-lg bg-surface shadow-[0_10px_18px_-12px_rgb(17_20_19/0.6)] [--krama-ink:rgb(232_104_74/0.65)]"
      />
      <div
        className={cn(
          "relative rounded-b-md px-5 pt-6 shadow-[0_28px_50px_-30px_rgb(17_20_19/0.7)] sm:px-7",
          WALLS[center.tone],
        )}
      >
        {/* Sign */}
        <p className="mx-auto w-fit max-w-full rounded-md bg-surface px-5 py-2 text-center text-on-surface shadow-md">
          <span className="block text-3xl font-extrabold leading-none tracking-tight text-primary">
            {center.short}
          </span>
          <span className="mt-1 block text-[11px] font-bold uppercase tracking-widest">
            {center.name}
          </span>
        </p>

        <div className="mt-6 grid grid-cols-[1fr_2.2fr_1fr] items-end gap-3 sm:gap-4">
          <Window />
          {/* Doorway */}
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border-[6px] border-b-0 border-surface bg-on-surface [perspective:900px]">
            <Image
              src={center.photo.src}
              alt={center.photo.alt}
              fill
              sizes={sizes}
              className="object-cover"
              {...(preload ? { preload: true } : {})}
            />
            <span className="absolute bottom-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-surface/95 px-2 py-0.5 text-[10px] font-bold text-on-surface">
              Temporary photo
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-0 origin-left rounded-t-full bg-[#7a5a3a] shadow-[inset_0_0_0_3px_rgb(0_0_0/0.12)] transition-transform duration-700 ease-out motion-reduce:transition-none",
                open
                  ? "[transform:rotateY(-82deg)]"
                  : "[transform:rotateY(-24deg)] group-hover/door:[transform:rotateY(-82deg)]",
              )}
            >
              <span className="absolute inset-x-[18%] top-[22%] h-[30%] rounded-t-full border-2 border-black/15" />
              <span className="absolute inset-x-[18%] bottom-[10%] h-[30%] rounded-sm border-2 border-black/15" />
              <span className="absolute right-[12%] top-[58%] size-3 rounded-full bg-secondary shadow" />
            </span>
          </div>
          <Window />
        </div>
      </div>
      {/* Step */}
      <div aria-hidden="true" className="-mx-[5%] h-3 rounded-sm bg-on-surface/15" />

      <button
        type="button"
        aria-pressed={open}
        onClick={() => setOpen((value) => !value)}
        className="mx-auto mt-4 flex min-h-11 items-center gap-2 rounded-full border border-primary/30 bg-surface px-4 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span aria-hidden="true" className="material-symbols-outlined text-[20px]!">
          {open ? "door_front" : "door_open"}
        </span>
        {open ? "Close the door" : "Peek inside"}
        <span className="sr-only"> {center.name}</span>
      </button>
    </div>
  );
}

function Window() {
  return (
    <span
      aria-hidden="true"
      className="relative mb-[45%] block aspect-square rounded-t-full border-[5px] border-surface bg-tertiary-container/80"
    >
      <span className="absolute inset-y-0 left-1/2 w-[5px] -translate-x-1/2 bg-surface" />
      <span className="absolute inset-x-0 top-1/2 h-[5px] -translate-y-1/2 bg-surface" />
    </span>
  );
}
