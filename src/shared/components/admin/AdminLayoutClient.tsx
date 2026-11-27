"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";

export function AdminLayoutClient({
  children,
  accessLabel,
}: {
  children: React.ReactNode;
  accessLabel: string;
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
    <div className="flex min-h-screen bg-surface-container-low font-body-md text-body-md">
      <AdminSidebar accessLabel={accessLabel} isOpen={isSidebarOpen} onClose={closeSidebar} />

      <div
        inert={isSidebarOpen}
        className="flex-1 flex flex-col min-h-screen w-full lg:ml-72 lg:w-[calc(100%-18rem)] transition-colors duration-150"
      >
        <AdminHeader
          sidebarTriggerRef={triggerRef}
          isSidebarOpen={isSidebarOpen}
          onOpenSidebar={() => setIsSidebarOpen(true)}
        />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 flex flex-col overflow-x-hidden max-w-full"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
