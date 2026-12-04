"use client";

import { forwardRef } from "react";
import { FormSelect, type FormSelectProps } from "@/shared/components/ui/FormSelect";
import { MEDIA_CATEGORIES, type MediaCategory } from "@/shared/constants/media";

interface MediaTypeSelectProps extends Omit<FormSelectProps, "children"> {
  /** Types to offer; all when omitted. */
  allowed?: readonly MediaCategory[];
  /** Adds a first, empty option, e.g. "All types" or "Choose a type". */
  emptyLabel?: string;
}

/** The image type list, grouped as core programs, community centers, records and other. */
export const MediaTypeSelect = forwardRef<HTMLSelectElement, MediaTypeSelectProps>(
  ({ allowed, emptyLabel, ...props }, ref) => {
    const options = MEDIA_CATEGORIES.filter((c) => !allowed || allowed.includes(c.value));
    const groups = [...new Set(options.map((c) => c.group))];
    return (
      <FormSelect ref={ref} inputSize="md" {...props}>
        {emptyLabel !== undefined && <option value="">{emptyLabel}</option>}
        {groups.map((group) => (
          <optgroup key={group} label={group}>
            {options
              .filter((c) => c.group === group)
              .map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
          </optgroup>
        ))}
      </FormSelect>
    );
  },
);
MediaTypeSelect.displayName = "MediaTypeSelect";
