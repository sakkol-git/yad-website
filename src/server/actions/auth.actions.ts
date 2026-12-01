"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/shared/lib/supabase/server";
import { clearSessionCookies } from "@/shared/lib/supabase/session-cookies";
import { authService } from "../services/auth.service";
import { getClientIp, rateLimitByIP } from "@/lib/rateLimit";
import { staffRedirectPath } from "@/lib/staff-access";
import { getSiteUrl } from "@/lib/site-url";
import { logger } from "@/lib/logger";

const TOO_MANY = "Too many attempts. Please wait a few minutes and try again.";

async function allow(key: string, limit: number, window: string) {
  const ip = getClientIp(await headers());
  return (await rateLimitByIP(`${key}:${ip}`, limit, window)).success;
}

/**
 * Signing out runs on the server because only the server can read the session cookie. This browser
 * is signed out even if the provider can't be reached.
 */
export async function logout() {
  const supabase = await createClient();
  try {
    await authService.logout(supabase);
  } catch (error) {
    logger.error("Logout failed", error);
    clearSessionCookies(await cookies());
  }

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
