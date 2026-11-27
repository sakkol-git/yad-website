import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/shared/lib/utils";
import { STAFF_FIELD_CLASSES } from "./FormInput";

export interface FormTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** "md" is the staff portal field. */
  inputSize?: "default" | "md";
}

export const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ className, inputSize = "default", ...props }, ref) => {
    return (
      <textarea
        className={cn(
          inputSize === "md"
            ? cn(STAFF_FIELD_CLASSES, "min-h-24 py-2 leading-relaxed")
            : "flex min-h-[80px] w-full rounded-control border border-outline-variant bg-surface-container-low px-3 py-2 font-body-md text-sm text-on-surface ring-offset-background placeholder:text-on-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
FormTextarea.displayName = "FormTextarea";
