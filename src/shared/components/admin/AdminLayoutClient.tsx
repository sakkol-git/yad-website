"use client";

import { useState } from "react";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";

export function AdminLayoutClient({ children, role }: { children: React.ReactNode; role: string }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-surface-container-low font-body-md text-body-md">
      <AdminSidebar role={role} isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-h-screen w-full lg:ml-72 lg:w-[calc(100%-18rem)] transition-colors duration-150">
        <AdminHeader onOpenSidebar={() => setIsSidebarOpen(true)} />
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
