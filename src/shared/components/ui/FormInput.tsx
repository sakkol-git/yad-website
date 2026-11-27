import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/shared/lib/utils";

export interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: string;
  /** "md" is the staff portal field: 40px (44px on touch), regular weight. */
  inputSize?: "default" | "md";
}

/** Shared field chrome for the staff portal's input, select and textarea. */
export const STAFF_FIELD_CLASSES =
  "w-full rounded-control border border-outline-variant bg-surface-container-lowest px-3 text-sm font-normal text-on-surface placeholder:text-on-surface-variant/80 focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:bg-surface-container-low disabled:text-on-surface-variant aria-[invalid=true]:border-error aria-[invalid=true]:ring-error/20 transition-[border-color,box-shadow] duration-[var(--motion-feedback)]";

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ className, type, icon, inputSize = "default", ...props }, ref) => {
    const staff = inputSize === "md";
    return (
      <div className="relative w-full">
        <input
          type={type}
          className={cn(
            staff
              ? cn(
                  STAFF_FIELD_CLASSES,
                  "flex h-11 md:h-10 py-2 file:mr-3 file:border-0 file:bg-transparent file:text-sm file:font-semibold",
                )
              : "flex h-14 w-full rounded-control border border-outline-variant/30 bg-surface px-4 py-2 text-sm font-light text-on-surface ring-offset-background file:border-0 file:bg-transparent file:font-label-bold file:text-sm placeholder:text-on-surface-variant/50 focus-visible:outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50 transition-[border-color,box-shadow] duration-150",
            icon ? (staff ? "pl-10" : "pl-12 pr-4") : staff ? "" : "px-4",
            className,
          )}
          ref={ref}
          {...props}
        />
        {icon && (
          <span
            aria-hidden="true"
            className={cn(
              "material-symbols-outlined absolute top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none",
              staff ? "left-3 text-[20px]" : "left-3 text-xl",
            )}
          >
            {icon}
          </span>
        )}
      </div>
    );
  },
);
FormInput.displayName = "FormInput";
