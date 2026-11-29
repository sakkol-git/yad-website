import { forwardRef, type LabelHTMLAttributes } from "react";
import { cn } from "@/shared/lib/utils";

export type FormLabelProps = LabelHTMLAttributes<HTMLLabelElement>;

export const FormLabel = forwardRef<HTMLLabelElement, FormLabelProps>(
  ({ className, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          "mb-2 block text-sm font-semibold leading-snug text-on-surface peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
          className,
        )}
        {...props}
      />
    );
  },
);
FormLabel.displayName = "FormLabel";
