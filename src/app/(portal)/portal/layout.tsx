import { PortalHeader } from "./components/PortalHeader";
import { KramaBand } from "@/shared/components/editorial";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "User Portal | YAD",
  robots: "noindex, nofollow",
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    // `public-site` gives the portal the site's cream canvas and white surfaces. Portal screens are
    // tools, so they take the colours and type only: no tilts, tape or hand-drawn marks.
    <div className="public-site min-h-screen bg-background flex flex-col">
      <PortalHeader />
      <KramaBand tone="forest" className="h-1.5" />

      {/* Main Content Area */}
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 max-w-container-max w-full mx-auto px-margin-mobile md:px-margin-desktop py-8"
      >
        {children}
      </main>
    </div>
  );
}
