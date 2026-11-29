import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/shared/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?:
    | "default"
    | "primary"
    | "secondary"
    | "secondary-container"
    | "outline"
    | "ghost"
    | "link"
    | "danger"
    | "neutral"
    | "danger-outline";
  /**
   * Public site: default, sm, lg, icon (readable sentence case; lg for form submits).
   * Staff portal: md, compact, icon-md (sentence case, see docs/ADMIN_UI.md).
   */
  size?: "default" | "sm" | "lg" | "icon" | "md" | "compact" | "icon-md";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    const variantClasses = {
      default: "bg-primary text-white border border-transparent hover:bg-primary/90",
      primary: "bg-primary text-white border border-transparent hover:bg-primary/90",
      secondary: "bg-secondary text-on-secondary border border-transparent hover:bg-secondary/90",
      "secondary-container":
        "bg-surface border border-outline-variant/30 text-on-surface hover:bg-surface-container/50",
      outline: "border border-primary text-primary hover:bg-primary hover:text-on-primary",
      ghost: "text-on-surface-variant hover:text-primary hover:bg-surface-container/50",
      link: "text-primary underline-offset-4 hover:underline",
      danger: "bg-error text-on-error border border-transparent hover:bg-error/90",
      // Staff portal: Cancel and other secondary actions; a quieter "no" next to a primary action.
      neutral:
        "bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low",
      "danger-outline":
        "bg-surface-container-lowest text-error border border-error/60 hover:bg-error-container hover:text-on-error-container",
    };

    const sizeClasses = {
      default: "h-12 gap-2 px-6 text-base font-semibold rounded-control",
      sm: "h-11 gap-2 px-5 text-sm font-semibold rounded-control",
      lg: "h-14 gap-2 px-8 text-base font-semibold rounded-control",
      icon: "h-12 w-12 rounded-control flex items-center justify-center",
      md: "h-11 md:h-10 gap-2 px-4 text-sm font-semibold rounded-control",
      compact: "h-11 md:h-8 gap-1.5 px-3 text-sm font-semibold rounded-control",
      "icon-md": "size-11 md:size-10 rounded-control flex items-center justify-center",
    };

    const baseClasses =
      "inline-flex items-center justify-center whitespace-nowrap transition-[color,background-color,border-color,opacity,transform] duration-[var(--motion-feedback)] ease-in-out motion-reduce:transition-none motion-safe:active:scale-[0.97] active:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background forced-colors:focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-50";

    return (
      <Comp
        className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button };
