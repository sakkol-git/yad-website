import type { ReactNode } from "react";

/**
 * Two kinds of empty: "No partners yet." with the action that adds one, or
 * "No partners match this search." with a way to clear it.
 */
export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 px-6 py-12 text-center">
      <p className="text-sm font-semibold text-on-surface">{title}</p>
      {description && <p className="max-w-prose text-sm text-on-surface-variant">{description}</p>}
      {action}
    </div>
  );
}
