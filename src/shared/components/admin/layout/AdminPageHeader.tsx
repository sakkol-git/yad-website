import React from "react";

interface AdminPageHeaderProps {
  /** Equal to the sidebar label (see nav.ts). */
  title: string;
  /** One line saying what the page is for. */
  description?: string;
  /** The page's main action, on the right. */
  actions?: React.ReactNode;
}

export function AdminPageHeader({ title, description, actions }: AdminPageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0 break-words">
        <h1 className="font-headline-md text-[28px] font-bold leading-[1.2] tracking-[-0.01em] text-on-surface">
          {title}
        </h1>
        {description && (
          <p className="mt-1 max-w-prose text-sm text-on-surface-variant">{description}</p>
        )}
      </div>
      {actions && <div className="flex max-w-full flex-wrap items-center gap-3">{actions}</div>}
    </div>
  );
}
