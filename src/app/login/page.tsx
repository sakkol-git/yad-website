import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/features/Entities/auth/components/LoginForm";

export const metadata: Metadata = { title: "Staff sign in", robots: "noindex, nofollow" };

export default function StaffLoginPage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-background">
      <Suspense
        fallback={
          <p className="p-8" role="status">
            Just a moment...
          </p>
        }
      >
        <LoginForm />
      </Suspense>
    </main>
  );
}
