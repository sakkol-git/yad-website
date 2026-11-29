import { forwardRef, type SelectHTMLAttributes } from "react";
import { cn } from "@/shared/lib/utils";
import { PUBLIC_FIELD_CLASSES, STAFF_FIELD_CLASSES } from "./FormInput";

export interface FormSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** "md" is the staff portal field: 40px (44px on touch). */
  inputSize?: "default" | "md";
}

export const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>(
  ({ className, inputSize = "default", ...props }, ref) => {
    const staff = inputSize === "md";
    return (
      <div className="relative w-full">
        <select
          className={cn(
            staff
              ? cn(STAFF_FIELD_CLASSES, "h-11 md:h-10 pr-9")
              : cn(PUBLIC_FIELD_CLASSES, "h-12 pr-11"),
            "appearance-none",
            className,
          )}
          ref={ref}
          {...props}
        />
        <span
          aria-hidden="true"
          className={cn(
            "material-symbols-outlined pointer-events-none absolute top-1/2 -translate-y-1/2 text-[20px] text-on-surface-variant",
            staff ? "right-2" : "right-3",
          )}
        >
          expand_more
        </span>
      </div>
    );
  },
);
FormSelect.displayName = "FormSelect";
