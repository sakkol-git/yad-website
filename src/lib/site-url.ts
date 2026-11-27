/**
 * Public origin of the site, without a trailing slash. NEXT_PUBLIC_SITE_URL wins;
 * on Vercel the project's production domain is used if it isn't set.
 */
export function getSiteUrl(): string {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url =
    process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : undefined);
  if (!url) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("NEXT_PUBLIC_SITE_URL is not configured");
    }
    return "http://localhost:3000";
  }
  return url.replace(/\/+$/, "");
}
