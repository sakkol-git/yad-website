import { safeRedirectPath } from "./safe-redirect";

export const STAFF_LOGIN_PATH = "/loing";

/** Only staff destinations may be resumed after signing in. */
export function staffRedirectPath(value?: string | null): string {
  const path = safeRedirectPath(value, "/admin/dashboard");
  const pathname = new URL(path, "https://internal.invalid").pathname;
  return pathname === "/admin" || pathname.startsWith("/admin/") ? path : "/admin/dashboard";
}
