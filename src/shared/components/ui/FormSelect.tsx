import { forwardRef, type SelectHTMLAttributes } from "react";
import { cn } from "@/shared/lib/utils";
import { STAFF_FIELD_CLASSES } from "./FormInput";

export interface FormSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** "md" is the staff portal field: 40px (44px on touch) with a chevron. */
  inputSize?: "default" | "md";
}

export const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>(
  ({ className, inputSize = "default", ...props }, ref) => {
    if (inputSize === "md") {
      return (
        <div className="relative w-full">
          <select
            className={cn(STAFF_FIELD_CLASSES, "h-11 md:h-10 appearance-none pr-9", className)}
            ref={ref}
            {...props}
          />
          <span
            aria-hidden="true"
            className="material-symbols-outlined pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[20px] text-on-surface-variant"
          >
            expand_more
          </span>
        </div>
      );
    }
    return (
      <select
        className={cn(
          "flex h-12 w-full items-center justify-between rounded-control border border-outline-variant bg-surface-container-low px-3 py-2 font-body-md text-sm text-on-surface ring-offset-background placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors appearance-none",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
FormSelect.displayName = "FormSelect";
