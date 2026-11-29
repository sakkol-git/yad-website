import React from "react";

interface PortalPageLayoutProps {
  children: React.ReactNode;
  className?: string;
}

/** Spacing wrapper for member portal pages. Content shows at once, with no entrance animation. */
export function PortalPageLayout({ children, className = "" }: PortalPageLayoutProps) {
  return <div className={`space-y-6 md:space-y-8 ${className}`}>{children}</div>;
}
