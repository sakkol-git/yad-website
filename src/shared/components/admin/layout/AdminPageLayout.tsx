import React from "react";

interface AdminPageLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function AdminPageLayout({ children, className = "" }: AdminPageLayoutProps) {
  return (
    <div
      className={`min-w-0 flex-1 p-gutter lg:p-10 max-w-[1600px] w-full mx-auto animate-fade-in ${className}`}
    >
      {children}
    </div>
  );
}
