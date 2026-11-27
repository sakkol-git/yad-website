"use client";

import Link from "next/link";
import { Button } from "@/shared/components/ui/Button";
import { Menu, type MenuGroup, type MenuItem } from "./Menu";

export interface RowPrimaryAction {
  label: string;
  onClick?: () => void;
  href?: string;
  /** Opens in a new tab; give an `ariaLabel` that says so. */
  external?: boolean;
  ariaLabel?: string;
  variant?: "neutral" | "primary";
  disabled?: boolean;
}

interface RowActionsProps {
  /** The record's name, used in the menu's accessible name. */
  name: string;
  primary?: RowPrimaryAction;
  /** Other actions; danger items are placed last. */
  items?: MenuItem[];
  /** Extra labelled groups, such as "Set status". */
  groups?: MenuGroup[];
  disabled?: boolean;
}

/** The last column of every staff table: one visible action, the rest in a menu, Delete last. */
export function RowActions({ name, primary, items = [], groups = [], disabled }: RowActionsProps) {
  const regular = items.filter((item) => item.tone !== "danger");
  const danger = items.filter((item) => item.tone === "danger");
  const menuGroups: MenuGroup[] = [{ items: regular }, ...groups, { items: danger }];
  const hasMenu = menuGroups.some((group) => group.items.length > 0);

  return (
    <div className="flex items-center justify-end gap-1.5">
      {primary &&
        (primary.href ? (
          <Button asChild size="compact" variant={primary.variant ?? "neutral"}>
            {primary.external ? (
              <a
                href={primary.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={primary.ariaLabel}
              >
                {primary.label}
              </a>
            ) : (
              <Link href={primary.href} aria-label={primary.ariaLabel}>
                {primary.label}
              </Link>
            )}
          </Button>
        ) : (
          <Button
            type="button"
            size="compact"
            variant={primary.variant ?? "neutral"}
            onClick={primary.onClick}
            disabled={disabled || primary.disabled}
            aria-label={primary.ariaLabel}
          >
            {primary.label}
          </Button>
        ))}
      {hasMenu && (
        <Menu label={`More actions for ${name}`} groups={menuGroups} disabled={disabled} />
      )}
    </div>
  );
}
