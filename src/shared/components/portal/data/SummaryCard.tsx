import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SummaryCardProps {
  title: string;
  icon: string;
  colorVariant: "primary" | "secondary" | "tertiary";
  href: string;
  actionText: string;
  children: React.ReactNode;
}

export function SummaryCard({
  title,
  icon,
  colorVariant,
  href,
  actionText,
  children,
}: SummaryCardProps) {
  // Paper-tone accents. Small text uses the darker ink of each colour so it keeps 4.5:1 contrast.
  const colors = {
    primary: "bg-primary text-on-primary",
    secondary: "bg-secondary-container text-on-secondary-container",
    tertiary: "bg-tertiary-container text-on-tertiary-container",
  };

  const actionColors = {
    primary: "text-primary",
    secondary: "text-secondary-text",
    tertiary: "text-on-tertiary-container",
  };

  const edges = {
    primary: "border-t-primary",
    secondary: "border-t-secondary-fixed",
    tertiary: "border-t-tertiary-fixed-dim",
  };

  const iconClasses = colors[colorVariant];
  const actionTextClass = actionColors[colorVariant];

  return (
    <div
      className={`group relative flex h-full flex-col rounded-md border border-t-4 border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.4)] transition-colors duration-300 hover:border-primary/40 ${edges[colorVariant]}`}
    >
      <div className="flex items-center gap-4 mb-6">
        <div
          className={`flex size-12 shrink-0 items-center justify-center rounded-full ${iconClasses}`}
        >
          <span aria-hidden="true" className="material-symbols-outlined text-2xl">
            {icon}
          </span>
        </div>
        <h2 className="text-xl font-semibold tracking-tight text-on-surface">{title}</h2>
      </div>

      <div className="flex-1 mb-6">{children}</div>

      <Link
        href={href}
        className={`mt-auto flex items-center text-sm font-medium text-on-surface-variant hover:${actionTextClass} transition-colors min-h-11 w-fit group/link`}
      >
        <ArrowRight
          aria-hidden="true"
          className={`w-4 h-4 mr-2 shrink-0 transition-[transform,box-shadow,border-color] duration-300 ease-out ${actionTextClass}`}
        />
        <span>{actionText}</span>
      </Link>
    </div>
  );
}
