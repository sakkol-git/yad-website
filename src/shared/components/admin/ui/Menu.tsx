"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { cn } from "@/shared/lib/utils";
import { IconButton } from "./IconButton";
import { Button } from "@/shared/components/ui/Button";

export interface MenuItem {
  label: string;
  onSelect?: () => void;
  href?: string;
  /** Opens in a new tab; the label should say so. */
  external?: boolean;
  tone?: "danger";
  disabled?: boolean;
  icon?: string;
  /** Set for choices such as a status; the item becomes a radio item. */
  checked?: boolean;
}

export interface MenuGroup {
  label?: string;
  items: MenuItem[];
}

interface MenuProps {
  /** Accessible name of the trigger, e.g. "More actions for Sokha Chan". */
  label: string;
  groups: MenuGroup[];
  /** Visible trigger text; without it the trigger is an icon button. */
  triggerText?: string;
  icon?: string;
  disabled?: boolean;
}

const ITEM =
  "flex w-full min-h-11 md:min-h-9 items-center gap-2 rounded-control px-2.5 text-left text-sm text-on-surface outline-none hover:bg-surface-container-low focus-visible:bg-surface-container focus-visible:ring-2 focus-visible:ring-primary aria-disabled:pointer-events-none aria-disabled:opacity-50";

/**
 * Menu button following the WAI-ARIA menu pattern. The list is placed with fixed positioning in a
 * portal so table scroll areas never clip it.
 */
export function Menu({ label, groups, triggerText, icon = "more_vert", disabled }: MenuProps) {
  const [open, setOpen] = React.useState(false);
  const [position, setPosition] = React.useState<{ top: number; left: number } | null>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);
  const menuId = React.useId();
  const triggerId = React.useId();

  const visibleGroups = groups.filter((group) => group.items.length > 0);

  const close = React.useCallback((returnFocus: boolean) => {
    setOpen(false);
    setPosition(null);
    if (returnFocus) triggerRef.current?.focus();
  }, []);

  const items = () =>
    Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>(
        "[role^='menuitem']:not([aria-disabled='true'])",
      ) ?? [],
    );

  React.useLayoutEffect(() => {
    if (!open || !triggerRef.current || !menuRef.current) return;
    const trigger = triggerRef.current.getBoundingClientRect();
    const menu = menuRef.current.getBoundingClientRect();
    const fitsBelow = trigger.bottom + 4 + menu.height <= window.innerHeight - 8;
    setPosition({
      top: fitsBelow ? trigger.bottom + 4 : Math.max(8, trigger.top - 4 - menu.height),
      left: Math.min(Math.max(8, trigger.right - menu.width), window.innerWidth - menu.width - 8),
    });
  }, [open]);

  React.useEffect(() => {
    if (!open || !position) return;
    items()[0]?.focus();
  }, [open, position]);

  React.useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!menuRef.current?.contains(target) && !triggerRef.current?.contains(target)) close(false);
    };
    const onViewportChange = (event: Event) => {
      if (event.type === "scroll" && menuRef.current?.contains(event.target as Node)) return;
      close(false);
    };
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("resize", onViewportChange);
    window.addEventListener("scroll", onViewportChange, true);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("scroll", onViewportChange, true);
    };
  }, [open, close]);

  const onMenuKeyDown = (event: React.KeyboardEvent) => {
    const list = items();
    const index = list.indexOf(document.activeElement as HTMLElement);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      list[(index + 1) % list.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      list[(index - 1 + list.length) % list.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      list[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      list[list.length - 1]?.focus();
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close(true);
    } else if (event.key === "Tab") {
      close(false);
    }
  };

  const triggerProps = {
    ref: triggerRef,
    id: triggerId,
    disabled: disabled || visibleGroups.length === 0,
    "aria-haspopup": "menu" as const,
    "aria-expanded": open,
    "aria-controls": open ? menuId : undefined,
    onClick: () => (open ? close(false) : setOpen(true)),
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key === "ArrowDown" && !open) {
        event.preventDefault();
        setOpen(true);
      }
    },
  };

  const select = (item: MenuItem) => {
    close(true);
    item.onSelect?.();
  };

  const menu = open
    ? createPortal(
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-labelledby={triggerId}
          onKeyDown={onMenuKeyDown}
          style={{
            position: "fixed",
            top: position?.top ?? 0,
            left: position?.left ?? 0,
            visibility: position ? "visible" : "hidden",
          }}
          className="motion-surface-in z-[60] min-w-48 max-w-72 rounded-control border border-outline-variant bg-surface-container-lowest p-1 shadow-md"
        >
          {visibleGroups.map((group, groupIndex) => (
            <div
              key={group.label ?? groupIndex}
              role="group"
              aria-label={group.label}
              className={cn(groupIndex > 0 && "mt-1 border-t border-outline-variant/60 pt-1")}
            >
              {group.label && (
                <p
                  aria-hidden="true"
                  className="px-2.5 pb-1 pt-1.5 text-xs font-semibold text-on-surface-variant"
                >
                  {group.label}
                </p>
              )}
              {group.items.map((item) => {
                const role = item.checked === undefined ? "menuitem" : "menuitemradio";
                const className = cn(ITEM, item.tone === "danger" && "text-error");
                const content = (
                  <>
                    {item.checked !== undefined ? (
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined w-5 text-[18px] text-primary"
                      >
                        {item.checked ? "check" : ""}
                      </span>
                    ) : item.icon ? (
                      <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                        {item.icon}
                      </span>
                    ) : null}
                    <span className="min-w-0 flex-1">{item.label}</span>
                  </>
                );
                if (item.href) {
                  return item.external ? (
                    <a
                      key={item.label}
                      role={role}
                      tabIndex={-1}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={className}
                      aria-disabled={item.disabled || undefined}
                      onClick={() => close(false)}
                    >
                      {content}
                    </a>
                  ) : (
                    <Link
                      key={item.label}
                      role={role}
                      tabIndex={-1}
                      href={item.href}
                      className={className}
                      aria-disabled={item.disabled || undefined}
                      onClick={() => close(false)}
                    >
                      {content}
                    </Link>
                  );
                }
                return (
                  <div
                    key={item.label}
                    role={role}
                    tabIndex={-1}
                    aria-checked={item.checked}
                    aria-disabled={item.disabled || undefined}
                    className={cn(className, "cursor-pointer")}
                    onClick={() => !item.disabled && select(item)}
                    onKeyDown={(event) => {
                      if ((event.key === "Enter" || event.key === " ") && !item.disabled) {
                        event.preventDefault();
                        select(item);
                      }
                    }}
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          ))}
        </div>,
        document.body,
      )
    : null;

  return (
    <>
      {triggerText ? (
        <Button {...triggerProps} type="button" size="compact" variant="neutral">
          {triggerText}
          <span aria-hidden="true" className="material-symbols-outlined -mr-1 text-[18px]">
            expand_more
          </span>
        </Button>
      ) : (
        <IconButton {...triggerProps} icon={icon} label={label} tooltip={!open} />
      )}
      {menu}
    </>
  );
}
