"use client";

import { safeRedirectPath } from "@/lib/safe-redirect";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, RegisterInput } from "@/server/validators/auth.schema";
import { register as registerAction, loginWithGoogle } from "@/server/actions/auth.actions";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { UseFormRegister } from "react-hook-form";

function RegisterField({
  id,
  label,
  type = "text",
  placeholder,
  icon,
  error,
  register,
}: {
  id: keyof RegisterInput;
  label: string;
  type?: string;
  placeholder?: string;
  icon?: string;
  error?: string;
  register: UseFormRegister<RegisterInput>;
}) {
  return (
    <div>
      <label className="block kicker-label text-on-surface mb-1" htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        {icon && (
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl">
            {icon}
          </span>
        )}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          aria-required="true"
          aria-describedby={`register-${id}-error`}
          aria-invalid={!!error}
          className={`w-full ${icon ? "pl-10" : "px-4"} pr-4 h-12 bg-transparent rounded-md border ${
            error
              ? "border-error focus:ring-error focus:border-error"
              : "border-outline-variant/50 focus:border-primary focus:ring-primary"
          } focus:ring-1 text-on-surface text-sm font-light transition-colors duration-200 ease-in-out outline-none`}
          {...register(id)}
        />
      </div>
      <p
        id={`register-${id}-error`}
        role="alert"
        aria-live="polite"
        className={`text-xs mt-1 transition-opacity duration-200 ${
          error ? "text-error opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {error || "Placeholder"}
      </p>
    </div>
  );
}

export function RegisterForm() {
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
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const isWorking = isSubmitting || isPendingRouter;
  const hasErrors = Object.keys(errors).length > 0;

  const onSubmit = async (data: RegisterInput) => {
    setServerError(null);
    const result = await registerAction(data);

    if (!result?.success) {
      setServerError(result?.error || "An unexpected error occurred.");
      toast.error(result?.error || "Registration failed");
    } else {
      toast.success("Account created successfully!");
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
    <div className="min-h-screen bg-background flex flex-col lg:flex-row-reverse">
      {/* Branding/Image (Right Side on Desktop due to flex-row-reverse) */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <svg
            viewBox="0 0 400 400"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full object-cover"
          >
            <path
              fill="#fff"
              d="M37.5,-73.2C48.6,-64.8,57.7,-53.4,66.6,-41.5C75.5,-29.6,84.2,-17.1,86.5,-3.8C88.7,9.6,84.4,23.8,76.5,36.1C68.6,48.4,57.1,58.8,44.1,65.8C31.1,72.8,16.6,76.4,2.5,72.2C-11.6,68,-25.3,56.1,-37.2,46.6C-49.1,37.1,-59.2,30,-67.2,19.9C-75.2,9.8,-81.1,-3.3,-78.9,-15.5C-76.7,-27.7,-66.4,-39,-54.6,-47.9C-42.8,-56.8,-29.5,-63.3,-16.1,-67.5C-2.7,-71.7,10.8,-73.6,24.1,-75.7C37.4,-77.8,26.4,-81.6,37.5,-73.2Z"
              transform="translate(200 200) scale(1.1)"
            />
          </svg>
        </div>
        <div className="relative z-10 text-on-primary max-w-lg">
          <h1 className="text-4xl md:text-5xl font-light mb-6 tracking-tighter leading-[1.0]">
            Join YAD Cambodia
          </h1>
          <p className="text-lg opacity-90 leading-relaxed">
            Become a part of our community. Volunteer for projects, donate to causes you care about,
            and manage your homestays easily.
          </p>
        </div>
      </div>

      {/* Form (Left Side on Desktop due to flex-row-reverse) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8 lg:p-12 overflow-y-auto">
        <div className="w-full max-w-md rounded-control border border-outline-variant/30 bg-surface p-6 sm:p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
              <span className="material-symbols-outlined text-4xl">person_add</span>
            </div>
            <h1 className="text-3xl font-light text-on-surface mb-2 text-center tracking-tight">
              Create an Account
            </h1>
            <p className="text-on-surface-variant font-light text-sm text-center">
              Sign up to get started
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {hasErrors && (
              <div
                role="alert"
                aria-live="assertive"
                className="bg-error/10 border border-error/30 text-error rounded-md p-4 text-sm mb-4"
              >
                Please correct the errors below before submitting.
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <RegisterField
                id="first_name"
                label="First Name"
                placeholder="Sokha"
                error={errors.first_name?.message}
                register={register}
              />
              <RegisterField
                id="last_name"
                label="Last Name"
                placeholder="Chen"
                error={errors.last_name?.message}
                register={register}
              />
            </div>

            <RegisterField
              id="email"
              label="Email Address"
              type="email"
              placeholder="user@example.com"
              icon="mail"
              error={errors.email?.message}
              register={register}
            />

            <RegisterField
              id="password"
              label="Password"
              type="password"
              placeholder="••••••••"
              icon="lock"
              error={errors.password?.message}
              register={register}
            />

            <RegisterField
              id="confirmPassword"
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              icon="lock"
              error={errors.confirmPassword?.message}
              register={register}
            />

            <div
              role="alert"
              aria-live="assertive"
              className={`text-sm font-medium flex items-center justify-center gap-1.5 mt-2 transition-opacity duration-200 ${
                serverError ? "text-error opacity-100" : "opacity-0 pointer-events-none h-0 m-0"
              }`}
            >
              <span className="material-symbols-outlined text-lg">error</span>
              <p>{serverError || "Placeholder"}</p>
            </div>

            <button
              type="submit"
              disabled={isWorking}
              aria-busy={isWorking}
              aria-disabled={isWorking}
              className="w-full h-12 relative bg-primary text-white rounded-md font-bold text-xs uppercase tracking-widest hover:bg-primary/90 transition-colors duration-200 ease-in-out mt-6 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <span
                className={`absolute inset-0 flex items-center justify-center gap-2 transition-opacity duration-150 ${isWorking ? "opacity-0" : "opacity-100"}`}
              >
                Sign Up
                <span className="material-symbols-outlined text-xl">how_to_reg</span>
              </span>
              <span
                className={`absolute inset-0 flex items-center justify-center gap-2 transition-opacity duration-150 ${isWorking ? "opacity-100" : "opacity-0"}`}
                aria-hidden="true"
              >
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              </span>
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-surface-variant/50"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-surface text-on-surface-variant">Or continue with</span>
            </div>
          </div>

          <button
            onClick={onGoogleLogin}
            disabled={isPendingGoogle}
            className="w-full h-12 relative bg-transparent border border-outline-variant/50 rounded-md font-bold text-xs uppercase tracking-widest text-on-surface hover:border-primary transition-colors duration-200 ease-in-out disabled:opacity-70 disabled:cursor-not-allowed"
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
              <div className="w-5 h-5 border-2 border-on-surface border-t-transparent rounded-full animate-spin" />
            </span>
          </button>

          <div className="mt-8 text-center">
            <p className="text-sm text-on-surface-variant">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                Log In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
