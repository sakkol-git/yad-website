import React from "react";
import { FormLabel } from "@/shared/components/ui/FormLabel";
import { cn } from "@/shared/lib/utils";

interface FormFieldProps {
  label: string;
  /** The field's id; FormField gives it to the single child control. */
  htmlFor?: string;
  /** A hint under the label, e.g. a format. */
  description?: string;
  error?: string;
  /** Shows " *" (with "required" for screen readers). Use when most fields in the form are optional. */
  required?: boolean;
  /** Shows "(optional)". Use when most fields in the form are required. */
  optional?: boolean;
  children: React.ReactNode;
  className?: string;
}

/** The white panel every public form sits on. */
export const FORM_CARD_CLASSES =
  "rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-8";

/**
 * Label, hint and error for one control. The child control receives the id, `aria-describedby` and
 * `aria-invalid`, so screen readers announce the hint and the error with the field.
 */
export function FormField({
  label,
  htmlFor,
  description,
  error,
  required,
  optional,
  children,
  className,
}: FormFieldProps) {
  const generatedId = React.useId();
  const id = htmlFor ?? generatedId;
  const hintId = description ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  // A control may carry a form-wide error of its own; the field only adds to it.
  const control = React.isValidElement<Record<string, unknown>>(children)
    ? React.cloneElement(children, {
        id,
        "aria-describedby": describedBy ?? children.props["aria-describedby"],
        "aria-invalid": error ? true : children.props["aria-invalid"],
      })
    : children;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <FormLabel htmlFor={id} className="mb-0 font-body-md text-sm font-semibold text-on-surface">
        {label}
        {required && (
          <span className="text-error">
            <span aria-hidden="true"> *</span>
            <span className="sr-only"> (required)</span>
          </span>
        )}
        {optional && <span className="font-normal text-on-surface-variant"> (optional)</span>}
      </FormLabel>
      {description && (
        <p id={hintId} className="-mt-0.5 text-xs text-on-surface-variant">
          {description}
        </p>
      )}
      {control}
      {error && (
        <p id={errorId} className="flex items-start gap-1 text-xs font-medium text-error">
          <span aria-hidden="true" className="material-symbols-outlined text-[16px]">
            error
          </span>
          {error}
        </p>
      )}
    </div>
  );
}

/** A titled group of fields inside a long form. */
export function FormSection({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <fieldset className={cn("space-y-4", className)}>
      <legend className="mb-3 text-base font-bold text-on-surface">{title}</legend>
      {children}
    </fieldset>
  );
}
