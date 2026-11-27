import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/features/Entities/auth/components/AuthCard";
import { ResetPasswordForm } from "@/features/Entities/auth/components/ResetPasswordForm";
import { createClient } from "@/shared/lib/supabase/server";

export const metadata: Metadata = { title: "Choose a new password", robots: "noindex" };

export default async function ResetPasswordPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <AuthCard title="Choose a new password">
      {user ? (
        <ResetPasswordForm />
      ) : (
        <p>
          This reset link is no longer valid.{" "}
          <Link href="/auth/forgot-password" className="font-semibold text-primary">
            Request a new one
          </Link>
          .
        </p>
      )}
    </AuthCard>
  );
}
