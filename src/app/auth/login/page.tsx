import { LoginForm } from "@/features/Entities/auth/components/LoginForm";
import { Suspense } from "react";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          Just a moment...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
