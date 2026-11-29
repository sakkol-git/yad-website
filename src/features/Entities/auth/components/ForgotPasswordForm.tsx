"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { requestPasswordReset } from "@/server/actions/auth.actions";
import { Button } from "@/shared/components/ui/Button";
import { FormInput } from "@/shared/components/ui/FormInput";

export function ForgotPasswordForm() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "");
    setError(null);
    startTransition(async () => {
      const result = await requestPasswordReset(email);
      if (result.success) setSent(true);
      else setError(result.error ?? "Something went wrong.");
    });
  };

  return (
    <>
      {sent ? (
        <p role="status">
          If an account exists for that address, we have emailed a link to choose a new password.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-bold">
            Email address
            <FormInput
              className="mt-2 bg-surface font-normal placeholder:text-on-surface-variant focus-visible:ring-2 focus-visible:ring-primary"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </label>
          {error && (
            <p role="alert" className="text-sm text-error">
              {error}
            </p>
          )}
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? "Sending..." : "Send reset link"}
          </Button>
        </form>
      )}
      <Link
        href="/auth/login"
        className="mt-6 inline-block rounded-control text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        Back to sign in
      </Link>
    </>
  );
}
