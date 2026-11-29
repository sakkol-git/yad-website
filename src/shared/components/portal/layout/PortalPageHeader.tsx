import React from "react";
import { Kicker } from "@/shared/components/editorial";

interface PortalPageHeaderProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

/**
 * Standardized header for Portal pages.
 * Displays page title, description, and an optional slot for primary actions.
 */
export function PortalPageHeader({ title, description, actions }: PortalPageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-dashed border-primary/30 pb-6 mb-6">
      <div>
        <Kicker className="mb-3">Member portal</Kicker>
        <h1 className="text-[28px] md:text-[40px] font-extrabold text-primary leading-tight tracking-tighter">
          {title}
        </h1>
        {description && (
          <p className="text-sm md:text-base text-on-surface-variant mt-2 max-w-3xl">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex shrink-0 w-full sm:w-auto">{actions}</div>}
    </div>
  );
}
