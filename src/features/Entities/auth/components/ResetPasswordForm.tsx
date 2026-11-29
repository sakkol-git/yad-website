"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { updatePassword } from "@/server/actions/auth.actions";
import { Button } from "@/shared/components/ui/Button";
import { FormField } from "@/shared/components/ui/FormField";
import { FormInput } from "@/shared/components/ui/FormInput";

export function ResetPasswordForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setError(null);
    startTransition(async () => {
      const result = await updatePassword(
        String(data.get("password") ?? ""),
        String(data.get("confirmPassword") ?? ""),
      );
      if (!result.success) {
        setError(result.error ?? "Something went wrong.");
        return;
      }
      toast.success("Password changed");
      router.push("/auth/redirect");
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField label="New password" htmlFor="password">
        <FormInput
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
        />
      </FormField>
      <FormField label="Repeat new password" htmlFor="confirmPassword">
        <FormInput
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
        />
      </FormField>
      {error && (
        <p role="alert" className="text-sm text-error">
          {error}
        </p>
      )}
      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? "Saving..." : "Change password"}
      </Button>
    </form>
  );
}
