import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

/** Small capitals with a krama square: the label above a section's statement. */
export function Kicker({
  children,
  tone = "forest",
  className,
}: {
  children: ReactNode;
  tone?: "forest" | "light";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]",
        tone === "light" ? "text-on-primary" : "text-primary",
        className,
      )}
    >
      <span aria-hidden="true" className="krama inline-block size-4 shrink-0 rounded-sm" />
      {children}
    </p>
  );
}
