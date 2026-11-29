import { useState } from "react";
import Image from "next/image";
import { cn } from "@/shared/lib/utils";
import type { PartnerItem } from "@/features/Entities/partners/types/partner.types";

/**
 * Every partner gets the same card: a logo tile, the name, the partnership type and, when there is a
 * website, a link that covers the card. A missing or broken logo shows initials in the same tile.
 */
export function PartnerCard({ partner }: { partner: PartnerItem }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const { name, type, logoUrl, websiteUrl } = partner;
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => Array.from(word)[0])
    .join("")
    .toUpperCase();

  return (
    <article
      className={cn(
        "relative flex h-full min-w-0 flex-col rounded-md border border-outline-variant/40 bg-surface p-3 shadow-[0_18px_40px_-20px_rgb(17_20_19/0.4)]",
        websiteUrl &&
          "group transition-[translate,box-shadow] duration-300 focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-4 focus-within:ring-offset-background hover:shadow-[0_28px_50px_-22px_rgb(17_20_19/0.5)] motion-safe:hover:-translate-y-1",
      )}
    >
      <div className="relative flex aspect-[3/2] items-center justify-center overflow-hidden rounded-sm border border-outline-variant/30 bg-white">
        {logoUrl && !logoFailed ? (
          <Image
            src={logoUrl}
            alt={`${name} logo`}
            fill
            onError={() => setLogoFailed(true)}
            className="object-contain p-5"
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <span aria-hidden="true" className="text-4xl font-semibold text-primary">
            {initials}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col items-start px-2 pb-2 pt-4">
        <h3 className="text-lg font-semibold leading-snug text-on-surface [overflow-wrap:anywhere]">
          {name}
        </h3>
        {type && <p className="mt-1 text-sm text-on-surface-variant">{type}</p>}
        {websiteUrl && (
          <a
            href={websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-primary after:absolute after:inset-0 focus-visible:outline-none group-hover:underline"
          >
            Visit website
            <span className="sr-only"> of {name} (opens in a new tab)</span>
            <span aria-hidden="true" className="material-symbols-outlined text-lg">
              open_in_new
            </span>
          </a>
        )}
      </div>
    </article>
  );
}
