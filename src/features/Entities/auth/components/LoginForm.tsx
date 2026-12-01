"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AuthCard } from "./AuthCard";
import { Button } from "@/shared/components/ui/Button";
import { loginWithGoogle } from "@/server/actions/auth.actions";

const START_FAILED = "We couldn't start Google sign-in. Please try again.";

const CALLBACK_ERRORS: Record<string, string> = {
  staff_only:
    "This Google account doesn't have staff access. Choose another account, or ask an administrator to add your email address.",
  auth_failed: "We could not complete sign-in. Please try again.",
};

export function LoginForm() {
  const searchParams = useSearchParams();
  const redirectedFrom = searchParams.get("redirectedFrom");

  const [error, setError] = useState<string | null>(
    CALLBACK_ERRORS[searchParams.get("error") ?? ""] ?? null,
  );
  const [isStarting, setIsStarting] = useState(false);

  // Coming back from Google with the Back button can restore this page mid-request.
  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) setIsStarting(false);
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  const onGoogleLogin = async () => {
    setError(null);
    setIsStarting(true);
    try {
      const result = await loginWithGoogle(redirectedFrom ?? undefined);
      if (result.success && result.targetUrl) {
        window.location.assign(result.targetUrl);
        return;
      }
      setError(result.error || START_FAILED);
    } catch {
      setError(START_FAILED);
    }
    setIsStarting(false);
  };

  return (
    <AuthCard
      title="Staff sign in"
      intro="For YAD staff and administrators. Use the Google account your administrator added."
    >
      <div role="alert" aria-live="assertive">
        {error && (
          <p className="mb-5 flex items-start gap-2 text-sm font-medium text-error">
            <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-lg">
              error
            </span>
            {error}
          </p>
        )}
      </div>
      <Button
        type="button"
        variant="neutral"
        size="lg"
        className="w-full gap-3"
        onClick={onGoogleLogin}
        disabled={isStarting}
        aria-busy={isStarting}
      >
        <Image src="/assets/icons/google-icon-logo-svgrepo-com.svg" alt="" width={20} height={20} />
        {isStarting ? "Connecting to Google…" : "Continue with Google"}
      </Button>
    </AuthCard>
  );
}
