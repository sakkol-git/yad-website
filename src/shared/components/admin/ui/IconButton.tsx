import * as React from "react";
import Link from "next/link";
import { Button, type ButtonProps } from "@/shared/components/ui/Button";
import { cn } from "@/shared/lib/utils";

export interface IconButtonProps extends Omit<ButtonProps, "size" | "children" | "asChild"> {
  /** Material Symbols name. */
  icon: string;
  /** Accessible name, also shown as the tooltip. */
  label: string;
  /** Renders a link instead of a button. */
  href?: string;
  tooltip?: boolean;
  tooltipSide?: "top" | "bottom" | "left";
}

const SIDES = {
  top: "bottom-full left-1/2 mb-1.5 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-1.5 -translate-x-1/2",
  left: "right-full top-1/2 mr-1.5 -translate-y-1/2",
};

/** Icon-only control with a required name and a tooltip on hover and keyboard focus. */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon,
      label,
      href,
      tooltip = true,
      tooltipSide = "top",
      variant = "ghost",
      className,
      type = "button",
      ...props
    },
    ref,
  ) => {
    const glyph = (
      <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
        {icon}
      </span>
    );
    const classes = cn("text-on-surface-variant hover:text-on-surface", className);
    return (
      <span className="group/tip relative inline-flex">
        {href ? (
          <Button asChild size="icon-md" variant={variant} className={classes}>
            <Link href={href} aria-label={label}>
              {glyph}
            </Link>
          </Button>
        ) : (
          <Button
            ref={ref}
            type={type}
            size="icon-md"
            variant={variant}
            aria-label={label}
            className={classes}
            {...props}
          >
            {glyph}
          </Button>
        )}
        {tooltip && (
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute z-20 whitespace-nowrap rounded-control bg-inverse-surface px-2 py-1 text-xs font-medium text-inverse-on-surface opacity-0 transition-opacity duration-[var(--motion-feedback)] group-hover/tip:opacity-100 group-has-[:focus-visible]/tip:opacity-100 motion-reduce:transition-none",
              SIDES[tooltipSide],
            )}
          >
            {label}
          </span>
        )}
      </span>
    );
  },
);
IconButton.displayName = "IconButton";
