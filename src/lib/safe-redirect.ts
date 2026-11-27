/**
 * Accepts only same-site absolute paths ("/portal/dashboard?tab=1").
 * Anything that could leave the site ("//evil.com", "/\\evil.com",
 * "@evil.com", "https://…", control characters) yields the fallback.
 */
export function safeRedirectPath(value: string | null | undefined, fallback: string): string {
  if (!value || !value.startsWith("/")) return fallback;
  if (value.startsWith("//") || /[\\\u0000-\u001f\u007f]/.test(value)) return fallback;

  const base = "http://internal.invalid";
  try {
    const url = new URL(value, base);
    if (url.origin !== base || url.pathname.startsWith("//")) return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}
