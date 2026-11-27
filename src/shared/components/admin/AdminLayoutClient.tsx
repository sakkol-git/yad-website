"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";
import type { AttentionCounts } from "./nav";

export function AdminLayoutClient({
  children,
  role,
  email,
  counts,
}: {
  children: React.ReactNode;
  role: string;
  email: string | null;
  counts: AttentionCounts | null;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeSidebar = useCallback(() => {
    setIsSidebarOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  useEffect(() => {
    const desktopViewport = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktopViewport.matches) setIsSidebarOpen(false);
    };
    desktopViewport.addEventListener("change", closeOnDesktop);
    return () => desktopViewport.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <div className="flex min-h-screen bg-surface-container-low font-body-md text-sm text-on-surface">
      <AdminSidebar
        role={role}
        email={email}
        counts={counts}
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      <div
        inert={isSidebarOpen}
        className="flex min-h-screen w-full flex-1 flex-col lg:ml-72 lg:w-[calc(100%-18rem)]"
      >
        <AdminHeader
          sidebarTriggerRef={triggerRef}
          isSidebarOpen={isSidebarOpen}
          onOpenSidebar={() => setIsSidebarOpen(true)}
        />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex max-w-full flex-1 flex-col overflow-x-hidden focus:outline-none"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
