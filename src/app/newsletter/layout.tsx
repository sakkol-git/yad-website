import type { ReactNode } from "react";

export default function NewsletterLayout({ children }: { children: ReactNode }) {
  return (
    <main id="main-content" tabIndex={-1} className="public-site min-h-screen bg-background">
      {children}
    </main>
  );
}
