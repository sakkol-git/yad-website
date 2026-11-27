"use client";

import type { Ref } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconButton } from "./ui/IconButton";
import { navItemFor } from "./nav";

export function AdminHeader({
  onOpenSidebar,
  sidebarTriggerRef,
  isSidebarOpen,
}: {
  onOpenSidebar?: () => void;
  sidebarTriggerRef?: Ref<HTMLButtonElement>;
  isSidebarOpen?: boolean;
}) {
  const pathname = usePathname();
  const current = navItemFor(pathname)?.name ?? "Staff portal";

  return (
    <header className="sticky top-0 z-10 flex h-15 items-center justify-between gap-3 border-b border-outline-variant bg-surface-container-lowest px-4 lg:px-8">
      <div className="flex min-w-0 items-center gap-2">
        {onOpenSidebar && (
          <span className="-ml-2 lg:hidden">
            <IconButton
              ref={sidebarTriggerRef}
              icon="menu"
              label="Open menu"
              tooltipSide="bottom"
              aria-controls="staff-navigation"
              aria-expanded={isSidebarOpen}
              onClick={onOpenSidebar}
            />
          </span>
        )}
        <p className="truncate text-sm">
          <span className="hidden text-on-surface-variant sm:inline">Staff portal / </span>
          <span className="font-semibold text-on-surface">{current}</span>
        </p>
      </div>
      <Link
        href="/"
        className="flex min-h-11 items-center gap-1.5 rounded-control px-3 text-sm font-semibold text-primary hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
          public
        </span>
        <span className="hidden sm:inline">View website</span>
        <span className="sr-only sm:hidden">View website</span>
      </Link>
    </header>
  );
}
