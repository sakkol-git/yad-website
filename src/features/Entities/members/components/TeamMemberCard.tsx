import { SafeImage } from "@/shared/components/ui/SafeImage";
import Link from "next/link";
import { cn } from "@/shared/lib/utils";
import { ImageRevealMask } from "@/shared/components/animations/ImageRevealMask";
import type { TeamMemberCardProps } from "@/features/Entities/members/types/member.types";

export function TeamMemberCard({
  name,
  role,
  description,
  image,
  extra,
  href,
  headingLevel: Heading = "h3",
}: TeamMemberCardProps) {
  // A taped photo print. Neighbours lean opposite ways (set by position in the grid, so a card
  // needs no index) and straighten when pointed at.
  const content = (
    <div
      className={cn(
        "group relative flex h-full w-full flex-col rounded-md border border-outline-variant/30 bg-surface p-3 pb-6 shadow-[0_18px_40px_-20px_rgb(17_20_19/0.4)] transition-[rotate,translate] duration-300 motion-safe:group-hover:-translate-y-1",
        extra,
      )}
    >
      <span
        aria-hidden="true"
        className="krama absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-2 opacity-90"
      />
      <div className="relative mb-5 aspect-[4/5] w-full overflow-hidden rounded-sm bg-surface-container">
        <ImageRevealMask className="w-full h-full">
          <SafeImage
            fallbackInitials={name
              .trim()
              .split(/\s+/)
              .slice(0, 2)
              .map((part) => part[0])
              .join("")}
            alt={`Portrait of ${name}`}
            src={image}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </ImageRevealMask>
      </div>

      {/* Text Content */}
      <div className="flex flex-col items-start px-2 text-left">
        <span className="mb-3 rounded-full bg-secondary-container px-3 py-1 text-xs font-bold uppercase tracking-widest text-on-secondary-container">
          {role}
        </span>
        <Heading className="mb-2 text-2xl font-medium tracking-tight text-on-surface transition-colors group-hover:text-primary">
          {name}
        </Heading>
        {description && (
          <p className="line-clamp-3 text-sm leading-relaxed text-on-surface-variant">
            {description}
          </p>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="group block h-full w-full cursor-pointer rounded-md transition-[rotate] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-8 focus-visible:ring-offset-background md:odd:-rotate-1 md:even:rotate-1 motion-safe:md:hover:rotate-0"
      >
        {content}
      </Link>
    );
  }

  return <div className="group h-full w-full md:odd:-rotate-1 md:even:rotate-1">{content}</div>;
}
