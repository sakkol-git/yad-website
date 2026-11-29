"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { updatePassword } from "@/server/actions/auth.actions";
import { Button } from "@/shared/components/ui/Button";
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
      <label className="block text-sm font-bold">
        New password
        <FormInput
          className="mt-2 bg-surface font-normal placeholder:text-on-surface-variant focus-visible:ring-2 focus-visible:ring-primary"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
        />
      </label>
      <label className="block text-sm font-bold">
        Repeat new password
        <FormInput
          className="mt-2 bg-surface font-normal placeholder:text-on-surface-variant focus-visible:ring-2 focus-visible:ring-primary"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
        />
      </label>
      {error && (
        <p role="alert" className="text-sm text-error">
          {error}
        </p>
      )}
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "Saving..." : "Change password"}
      </Button>
    </form>
  );
}
