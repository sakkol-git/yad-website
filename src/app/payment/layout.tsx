import type { ReactNode } from "react";

export default function PaymentLayout({ children }: { children: ReactNode }) {
  return (
    <div id="main-content" tabIndex={-1} className="public-site min-h-screen bg-background">
      {children}
    </div>
  );
}
