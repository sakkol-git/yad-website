"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useFocusTrap } from "@/shared/hooks/useFocusTrap";
import Link from "next/link";
import { unstable_rethrow, usePathname } from "next/navigation";
import { logout } from "@/server/actions/auth.actions";
import { Button } from "@/shared/components/ui/Button";
import { IconButton } from "./ui/IconButton";
import { navGroupsFor, type AttentionCounts } from "./nav";
import { formatCount } from "@/shared/lib/format";
import { cn } from "@/shared/lib/utils";

interface AdminSidebarProps {
  role: string;
  email: string | null;
  counts: AttentionCounts | null;
  isOpen?: boolean;
  onClose?: () => void;
}

export function AdminSidebar({ role, email, counts, isOpen = false, onClose }: AdminSidebarProps) {
  const groups = navGroupsFor(role);
  const accessLabel = role === "admin" ? "Administrator" : "Manager";
  const pathname = usePathname();
  const [isSigningOut, startSignOut] = useTransition();
  const [signOutFailed, setSignOutFailed] = useState(false);
  const sidebarRef = useRef<HTMLElement>(null);
  useFocusTrap(sidebarRef, isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", dismiss);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", dismiss);
    };
  }, [isOpen, onClose]);

  const handleLogout = () => {
    setSignOutFailed(false);
    startSignOut(async () => {
      try {
        await logout();
      } catch (error) {
        unstable_rethrow(error); // The action's redirect to the home page.
        setSignOutFailed(true);
      }
    });
  };

  return (
    <>
      {isOpen && (
        <div
          className="motion-overlay-in fixed inset-0 z-20 bg-inverse-surface/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        ref={sidebarRef}
        id="staff-navigation"
        role={isOpen ? "dialog" : undefined}
        aria-modal={isOpen || undefined}
        aria-label="Staff navigation"
        className={cn(
          "fixed inset-y-0 left-0 z-30 flex w-72 max-w-[calc(100%-2rem)] flex-col border-r border-outline-variant bg-surface-container-lowest transition-transform duration-300 ease-in-out motion-reduce:transition-none",
          isOpen
            ? "translate-x-0 shadow-md"
            : "invisible -translate-x-full lg:visible lg:translate-x-0",
        )}
      >
        <div aria-hidden="true" className="krama h-1 shrink-0 [--krama-ink:rgb(15_76_58/0.55)]" />
        <div className="flex h-15 shrink-0 items-center justify-between border-b border-outline-variant/60 px-5">
          <Link
            href="/admin/dashboard"
            className="-mx-1 flex items-center gap-2 rounded-control px-1 text-base font-bold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            onClick={onClose}
          >
            <span aria-hidden="true" className="material-symbols-outlined icon-fill text-[24px]">
              spa
            </span>
            YAD staff
          </Link>
          <span className="lg:hidden">
            <IconButton icon="close" label="Close menu" onClick={onClose} tooltipSide="left" />
          </span>
        </div>

        <nav aria-label="Sections" className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          {groups.map((group) => (
            <div key={group.label}>
              <h2 className="mb-1 px-3 text-xs font-semibold text-on-surface-variant">
                {group.label}
              </h2>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                  const waiting = counts && item.queue ? item.queue(counts) : 0;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "relative flex min-h-11 items-center gap-3 rounded-control px-3 text-sm font-medium transition-colors duration-[var(--motion-feedback)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary motion-reduce:transition-none",
                          isActive
                            ? "bg-surface-container font-semibold text-primary before:absolute before:inset-y-1.5 before:left-0 before:w-[3px] before:rounded-full before:bg-primary"
                            : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "material-symbols-outlined text-[20px]",
                            isActive && "icon-fill",
                          )}
                        >
                          {item.icon}
                        </span>
                        <span className="flex-1">{item.name}</span>
                        {waiting > 0 && (
                          <span className="rounded-control bg-warning-container px-1.5 py-0.5 text-xs font-semibold tabular-nums text-on-warning-container">
                            {formatCount(waiting)}
                            <span className="sr-only"> waiting</span>
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="shrink-0 space-y-3 border-t border-outline-variant/60 p-4">
          <div className="min-w-0 px-1">
            <p className="text-sm font-semibold text-on-surface">{accessLabel}</p>
            {email && <p className="truncate text-xs text-on-surface-variant">{email}</p>}
          </div>
          <div>
            {/* Always present, so screen readers announce the message when it appears. */}
            <div role="alert">
              {signOutFailed && (
                <p className="mb-2 px-1 text-sm font-medium text-error">
                  You&apos;re still signed in. Check your connection, then try signing out again.
                </p>
              )}
            </div>
            <Button
              size="md"
              variant="neutral"
              className="w-full"
              onClick={handleLogout}
              disabled={isSigningOut}
              aria-busy={isSigningOut}
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                logout
              </span>
              {isSigningOut ? "Signing out…" : "Sign out"}
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}
