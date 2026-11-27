import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { cn } from "@/shared/lib/utils";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  description?: string;
}

/** A labelled checkbox with an optional line explaining what it changes. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, className, id, ...props }, ref) => {
    const generated = useId();
    const inputId = id ?? generated;
    const hintId = description ? `${inputId}-hint` : undefined;
    return (
      <div className={cn("flex items-start gap-3", className)}>
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          aria-describedby={hintId}
          className="mt-0.5 size-5 shrink-0 cursor-pointer rounded-control accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          {...props}
        />
        <div>
          <label htmlFor={inputId} className="cursor-pointer text-sm font-semibold text-on-surface">
            {label}
          </label>
          {description && (
            <p id={hintId} className="text-xs text-on-surface-variant">
              {description}
            </p>
          )}
        </div>
      </div>
    );
  },
);
Checkbox.displayName = "Checkbox";
