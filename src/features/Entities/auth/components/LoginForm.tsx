"use client";

import { AuthCard } from "./AuthCard";
import { Button } from "@/shared/components/ui/Button";
import { FormField } from "@/shared/components/ui/FormField";
import { FormInput } from "@/shared/components/ui/FormInput";
import { staffRedirectPath } from "@/lib/staff-access";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginInput } from "@/server/validators/auth.schema";
import Image from "next/image";
import { login, loginWithGoogle } from "@/server/actions/auth.actions";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { UseFormRegister } from "react-hook-form";

function LoginField({
  id,
  label,
  type = "text",
  autoComplete,
  error,
  register,
  children,
}: {
  id: keyof LoginInput;
  label: string;
  type?: string;
  autoComplete: string;
  error?: string;
  register: UseFormRegister<LoginInput>;
  children?: React.ReactNode;
}) {
  return (
    <div>
      <FormField label={label} htmlFor={id} error={error}>
        <FormInput type={type} autoComplete={autoComplete} aria-required="true" {...register(id)} />
      </FormField>
      {children}
    </div>
  );
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectedFrom = searchParams.get("redirectedFrom");

  const [serverError, setServerError] = useState<string | null>(
    searchParams.get("error") === "staff_only"
      ? "Sign-in is available to YAD staff and administrators only."
      : searchParams.get("error") === "auth_failed"
        ? "We could not complete sign-in. Please try again."
        : null,
  );
  const [isStartingGoogle, setIsStartingGoogle] = useState(false);
  const [isPendingRouter, startTransitionRouter] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const isPasswordWorking = isSubmitting || isPendingRouter;
  const isWorking = isPasswordWorking || isStartingGoogle;

  const onSubmit = async (data: LoginInput) => {
    setServerError(null);
    const result = await login(data);

    if (!result?.success) {
      setServerError(result?.error || "An unexpected error occurred.");
      toast.error(result?.error || "Login failed");
    } else {
      toast.success("Logged in successfully!");
      const target = staffRedirectPath(redirectedFrom ?? result.targetUrl);
      if (target) {
        startTransitionRouter(() => {
          router.push(target);
          router.refresh();
        });
      }
    }
  };

  const onGoogleLogin = async () => {
    setServerError(null);
    setIsStartingGoogle(true);
    try {
      const result = await loginWithGoogle(redirectedFrom ?? undefined);
      if (result.success && result.targetUrl) {
        window.location.assign(result.targetUrl);
        return;
      }
      setServerError(result.error || "We couldn't start Google sign-in. Please try again.");
    } catch {
      setServerError("We couldn't start Google sign-in. Please try again.");
    }
    setIsStartingGoogle(false);
  };

  return (
    <AuthCard title="Staff sign in" intro="For YAD staff and administrators.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <LoginField
          id="email"
          autoComplete="email"
          label="Email address"
          type="email"
          error={errors.email?.message}
          register={register}
        />

        <LoginField
          id="password"
          autoComplete="current-password"
          label="Password"
          type="password"
          error={errors.password?.message}
          register={register}
        >
          <div className="text-right mt-2">
            <a
              href="/auth/forgot-password"
              className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              Forgot password?
            </a>
          </div>
        </LoginField>

        <div
          role="alert"
          aria-live="assertive"
          className={`text-sm font-medium flex items-center justify-center gap-1.5 mt-2 transition-opacity duration-200 ${
            serverError ? "text-error opacity-100" : "opacity-0 pointer-events-none h-0 m-0"
          }`}
        >
          <span aria-hidden="true" className="material-symbols-outlined text-lg">
            error
          </span>
          <p>{serverError || ""}</p>
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isWorking}
          aria-busy={isPasswordWorking}
          aria-disabled={isWorking}
          className="relative mt-6 w-full"
        >
          <span
            className={`transition-opacity duration-150 ${isPasswordWorking ? "opacity-0" : "opacity-100"}`}
          >
            Sign in
          </span>
          <span
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-150 ${isPasswordWorking ? "opacity-100" : "opacity-0"}`}
            aria-hidden="true"
          >
            <span className="h-5 w-5 rounded-full border-2 border-white border-t-transparent motion-safe:animate-spin" />
          </span>
        </Button>
      </form>
      <div className="my-6 flex items-center gap-4 text-sm text-on-surface-variant">
        <span className="h-px flex-1 bg-outline-variant/50" />
        <span>or</span>
        <span className="h-px flex-1 bg-outline-variant/50" />
      </div>
      <Button
        type="button"
        variant="neutral"
        size="lg"
        className="w-full gap-3"
        onClick={onGoogleLogin}
        disabled={isWorking}
        aria-busy={isStartingGoogle}
      >
        <Image src="/assets/icons/google-icon-logo-svgrepo-com.svg" alt="" width={20} height={20} />
        {isStartingGoogle ? "Connecting to Google…" : "Continue with Google"}
      </Button>
    </AuthCard>
  );
}
