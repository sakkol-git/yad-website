import { statusLabel, statusTone, type StatusDomain, type StatusTone } from "@/shared/lib/status";
import { cn } from "@/shared/lib/utils";

const TONE_CLASSES: Record<StatusTone, { badge: string; dot: string }> = {
  success: { badge: "bg-primary-fixed/50 text-on-primary-fixed-variant", dot: "bg-primary" },
  warning: { badge: "bg-warning-container text-on-warning-container", dot: "bg-warning" },
  info: { badge: "bg-info-container text-on-info-container", dot: "bg-info" },
  error: { badge: "bg-error-container text-on-error-container", dot: "bg-error" },
  neutral: { badge: "bg-surface-container-high text-on-surface-variant", dot: "bg-outline" },
};

/** Status shown as a dot and sentence-case text; colour comes from the shared status map. */
export function StatusBadge({
  domain,
  value,
  label,
  className,
}: {
  domain: StatusDomain;
  value: string | null | undefined;
  /** Overrides the text, e.g. "Admin" for a role. */
  label?: string;
  className?: string;
}) {
  const tone = TONE_CLASSES[statusTone(domain, value)];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-control px-2 py-0.5 text-xs font-semibold",
        tone.badge,
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", tone.dot)} />
      {label ?? statusLabel(value)}
    </span>
  );
}
