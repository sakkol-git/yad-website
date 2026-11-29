"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/shared/lib/supabase/server";
import { authService } from "../services/auth.service";
import { getClientIp, rateLimitByIP } from "@/lib/rateLimit";
import { staffRedirectPath } from "@/lib/staff-access";
import { getSiteUrl } from "@/lib/site-url";
import { logger } from "@/lib/logger";
import { PermissionsError, getCurrentRole } from "../permissions";
import { homePathFor, isStaff } from "../permissions/roles";
import {
  forgotPasswordSchema,
  loginSchema,
  resetPasswordSchema,
  type LoginInput,
  type RegisterInput,
} from "../validators/auth.schema";

const TOO_MANY = "Too many attempts. Please wait a few minutes and try again.";

async function allow(key: string, limit: number, window: string) {
  const ip = getClientIp(await headers());
  return (await rateLimitByIP(`${key}:${ip}`, limit, window)).success;
}

export async function login(input: LoginInput) {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) return { success: false, error: parsed.error.issues[0].message };
  if (!(await allow("login", 10, "10m"))) return { success: false, error: TOO_MANY };

  const supabase = await createClient();
  try {
    const { role } = await authService.login(supabase, parsed.data.email, parsed.data.password);
    revalidatePath("/", "layout");
    return { success: true, targetUrl: homePathFor(role) };
  } catch (error) {
    logger.info("Login failed", { reason: error instanceof Error ? error.message : "unknown" });
    return {
      success: false,
      error:
        error instanceof PermissionsError
          ? error.message
          : "Invalid email or password. Please try again.",
    };
  }
}

/** Public account creation is retired; staff accounts are managed by administrators. */
export async function register(_input: RegisterInput) {
  return {
    success: false,
    error: "Public registration is no longer available.",
    targetUrl: undefined,
  };
}

/** Always reports success, so it can't be used to discover who has an account. */
export async function requestPasswordReset(email: string) {
  const parsed = forgotPasswordSchema.safeParse({ email });
  if (!parsed.success) return { success: false, error: parsed.error.issues[0].message };
  if (!(await allow("reset", 5, "1h"))) return { success: false, error: TOO_MANY };

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${getSiteUrl()}/auth/callback?next=/auth/reset-password`,
  });
  if (error) logger.error("Password reset email failed", error);
  return { success: true };
}

/** Sets a new password for the session created by the emailed recovery link. */
export async function updatePassword(password: string, confirmPassword: string) {
  const parsed = resetPasswordSchema.safeParse({ password, confirmPassword });
  if (!parsed.success) return { success: false, error: parsed.error.issues[0].message };
  if (!(await allow("update-password", 10, "1h"))) return { success: false, error: TOO_MANY };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: "This reset link has expired. Request a new one." };
  }
  if (!isStaff(await getCurrentRole(supabase))) {
    return { success: false, error: "Staff access is required." };
  }
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) {
    logger.error("Password update failed", error);
    return { success: false, error: "We couldn't change your password. Try a different one." };
  }
  revalidatePath("/", "layout");
  return { success: true };
}

export async function logout() {
  const supabase = await createClient();
  try {
    await authService.logout(supabase);
  } catch (error) {
    logger.error("Logout failed", error);
  }

  revalidatePath("/", "layout");
  redirect("/");
}

/** Starts Google authentication; the callback verifies staff access before admitting the session. */
export async function loginWithGoogle(redirectPath?: string) {
  if (!(await allow("google-login", 10, "10m"))) {
    return { success: false, error: TOO_MANY };
  }

  try {
    const supabase = await createClient();
    const next = staffRedirectPath(redirectPath);
    const redirectTo = `${getSiteUrl()}/auth/callback?next=${encodeURIComponent(next)}`;
    const data = await authService.signInWithGoogle(supabase, redirectTo);
    if (data.url) return { success: true, targetUrl: data.url };
  } catch (error) {
    logger.error("Google sign-in could not start", error);
  }
  return { success: false, error: "We couldn't start Google sign-in. Please try again." };
}
