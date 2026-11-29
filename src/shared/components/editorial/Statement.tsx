import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

/** A section's headline: large, tight and plain, so the one `Mark` inside it stands out. */
export function Statement({
  children,
  as: Tag = "h2",
  id,
  className,
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
}) {
  return (
    <Tag
      id={id}
      className={cn(
        "text-balance text-[2.5rem] leading-[1.04] tracking-tighter text-on-surface sm:text-5xl lg:text-6xl",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
