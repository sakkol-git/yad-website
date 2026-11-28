import { RegisterForm } from "@/features/Entities/auth/components/RegisterForm";
import { Suspense } from "react";

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          Just a moment...
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}
