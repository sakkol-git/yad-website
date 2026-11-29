import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/shared/lib/utils";
import { PUBLIC_FIELD_CLASSES, STAFF_FIELD_CLASSES } from "./FormInput";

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
            : cn(PUBLIC_FIELD_CLASSES, "min-h-28 resize-y py-3 leading-relaxed"),
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
FormTextarea.displayName = "FormTextarea";
