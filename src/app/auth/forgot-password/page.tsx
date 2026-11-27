import type { Metadata } from "next";
import { AuthCard } from "@/features/Entities/auth/components/AuthCard";
import { ForgotPasswordForm } from "@/features/Entities/auth/components/ForgotPasswordForm";

export const metadata: Metadata = { title: "Reset your password", robots: "noindex" };

export default function ForgotPasswordPage() {
  return (
    <AuthCard title="Reset your password">
      <ForgotPasswordForm />
    </AuthCard>
  );
}
