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
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
  // A taped photo print, upright and aligned with its neighbours. A linked card stays in place on
  // hover; a deeper shadow, the name colour and a "View profile" line show that it opens a page.
  const content = (
    <div
      className={cn(
        "relative flex h-full w-full min-w-0 flex-col rounded-md border border-outline-variant/30 bg-surface p-3 pb-6 shadow-[0_18px_40px_-20px_rgb(17_20_19/0.4)] transition-shadow duration-200",
        href && "group-hover:shadow-[0_24px_48px_-20px_rgb(17_20_19/0.55)]",
        extra,
      )}
    >
      <span
        aria-hidden="true"
        className="krama absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-2 opacity-90"
      />
      <div className="relative mb-5 aspect-[4/5] w-full overflow-hidden rounded-sm bg-surface-container">
        <ImageRevealMask className="w-full h-full">
          {image ? (
            <SafeImage
              fallbackInitials={initials}
              alt={`Portrait of ${name}`}
              src={image}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-full items-center justify-center text-4xl font-semibold text-primary"
            >
              {initials}
            </span>
          )}
        </ImageRevealMask>
      </div>

      {/* Text Content */}
      <div className="flex min-w-0 flex-1 flex-col items-start px-2 text-left [overflow-wrap:anywhere]">
        <span className="mb-3 max-w-full rounded-full bg-secondary-container px-3 py-1 text-xs font-bold uppercase tracking-widest text-on-secondary-container">
          {role}
        </span>
        <Heading
          className={cn(
            "mb-2 text-2xl font-medium tracking-tight text-on-surface",
            href && "transition-colors group-hover:text-primary",
          )}
        >
          {name}
        </Heading>
        {description && (
          <p className="line-clamp-3 text-sm leading-relaxed text-on-surface-variant">
            {description}
          </p>
        )}
        {href && (
          <span className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-3 text-sm font-bold text-primary underline decoration-2 underline-offset-4">
            View profile
            <span aria-hidden="true" className="material-symbols-outlined text-lg">
              arrow_forward
            </span>
          </span>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="group block h-full w-full min-w-0 cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-8 focus-visible:ring-offset-background"
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="h-full w-full min-w-0">{content}</div>
  );
}
