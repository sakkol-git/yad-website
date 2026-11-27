import { PortalHeader } from "./components/PortalHeader";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "User Portal | YAD",
  robots: "noindex, nofollow",
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <PortalHeader />

      {/* Main Content Area */}
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-container-max w-full mx-auto px-margin-mobile md:px-margin-desktop py-8">
        {children}
      </main>
    </div>
  );
}
