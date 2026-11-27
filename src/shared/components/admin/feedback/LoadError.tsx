import Link from "next/link";
import { Button } from "@/shared/components/ui/Button";

/**
 * Shown when a page's records could not be loaded. A failure never looks like an empty table.
 * `retryHref` reloads the same view (with its search and page).
 */
export function LoadError({ what, retryHref }: { what: string; retryHref: string }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-control border border-error/40 bg-surface-container-lowest p-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p className="text-sm font-semibold text-on-surface">{what} couldn't be loaded.</p>
        <p className="text-sm text-on-surface-variant">
          Check your connection and try again. If it keeps happening, tell an administrator.
        </p>
      </div>
      <Button asChild size="md" variant="neutral">
        <Link href={retryHref}>Try again</Link>
      </Button>
    </div>
  );
}
