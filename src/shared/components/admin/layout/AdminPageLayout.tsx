import React from "react";
import { cn } from "@/shared/lib/utils";

interface AdminPageLayoutProps {
  children: React.ReactNode;
  className?: string;
}

/** The one content width and gutter for every staff page. */
export function AdminPageLayout({ children, className }: AdminPageLayoutProps) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full min-w-0 max-w-[1440px] flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
