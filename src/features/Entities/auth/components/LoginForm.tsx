"use client";

import { AuthCard } from "./AuthCard";
import { Button } from "@/shared/components/ui/Button";
import { FormField } from "@/shared/components/ui/FormField";
import { FormInput } from "@/shared/components/ui/FormInput";
import { safeRedirectPath } from "@/lib/safe-redirect";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginInput } from "@/server/validators/auth.schema";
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

  const [serverError, setServerError] = useState<string | null>(null);
  const [isPendingGoogle, startTransitionGoogle] = useTransition();
  const [isPendingRouter, startTransitionRouter] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const isWorking = isSubmitting || isPendingRouter;

  const onSubmit = async (data: LoginInput) => {
    setServerError(null);
    const result = await login(data);

    if (!result?.success) {
      setServerError(result?.error || "An unexpected error occurred.");
      toast.error(result?.error || "Login failed");
    } else {
      toast.success("Logged in successfully!");
      const target = safeRedirectPath(redirectedFrom, result.targetUrl ?? "/auth/redirect");
      if (target) {
        startTransitionRouter(() => {
          router.push(target);
          router.refresh();
        });
      }
    }
  };

  const onGoogleLogin = () => {
    startTransitionGoogle(async () => {
      setServerError(null);
      const result = await loginWithGoogle(redirectedFrom || undefined);
      if (!result?.success) {
        setServerError(result?.error || "Failed to login with Google.");
        toast.error(result?.error || "Failed to login with Google.");
      } else if (result.targetUrl) {
        window.location.href = result.targetUrl;
      }
    });
  };

  return (
    <AuthCard title="Welcome Back" intro="Sign in to your YAD account">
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
          aria-busy={isWorking}
          aria-disabled={isWorking}
          className="relative mt-6 w-full"
        >
          <span
            className={`transition-opacity duration-150 ${isWorking ? "opacity-0" : "opacity-100"}`}
          >
            Sign in
          </span>
          <span
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-150 ${isWorking ? "opacity-100" : "opacity-0"}`}
            aria-hidden="true"
          >
            <span className="h-5 w-5 rounded-full border-2 border-white border-t-transparent motion-safe:animate-spin" />
          </span>
        </Button>
      </form>

      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-surface-variant/50"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-surface text-on-surface-variant">Or continue with</span>
        </div>
      </div>

      <Button
        type="button"
        variant="neutral"
        size="lg"
        onClick={onGoogleLogin}
        disabled={isPendingGoogle}
        className="relative w-full"
      >
        <span
          className={`absolute inset-0 flex items-center justify-center gap-3 transition-opacity duration-150 ${isPendingGoogle ? "opacity-0" : "opacity-100"}`}
        >
          <Image
            src="/assets/icons/google-icon-logo-svgrepo-com.svg"
            alt="Google logo"
            width={20}
            height={20}
            className="w-5 h-5 object-contain"
          />
          Google
        </span>
        <span
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-150 ${isPendingGoogle ? "opacity-100" : "opacity-0"}`}
          aria-hidden="true"
        >
          <div className="w-5 h-5 border-2 border-on-surface border-t-transparent rounded-full motion-safe:animate-spin" />
        </span>
      </Button>

      <div className="mt-8 text-center">
        <p className="text-sm text-on-surface-variant">
          Don't have an account?{" "}
          <Link
            href="/auth/register"
            className="font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            Register
          </Link>
        </p>
      </div>
    </AuthCard>
  );
}
