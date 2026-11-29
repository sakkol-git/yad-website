import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";
import { Kicker } from "./Kicker";

/** A quiet, immediately visible introduction for forms, accounts and long reading. */
export function CalmHeading({
  kicker,
  title,
  intro,
  className,
}: {
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("min-w-0", className)}>
      <Kicker className="mb-4">{kicker}</Kicker>
      <h1 className="text-balance break-words text-4xl font-semibold leading-[1.1] tracking-tight text-primary sm:text-5xl">
        {title}
      </h1>
      {intro && (
        <div className="mt-5 max-w-2xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
          {intro}
        </div>
      )}
    </header>
  );
}
