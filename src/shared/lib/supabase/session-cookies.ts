/**
 * The staff session lives in cookies that only the server reads and writes, from the first sign-in
 * on. Pass these to every server-side Supabase client: whichever one writes the session, the browser
 * receives the same protection, and browser scripts can never read it.
 */
export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
  };
}

/** The session and its sign-in verifier, including the numbered parts of a large cookie. */
const SESSION_COOKIE = /^sb-.+-auth-token(-code-verifier)?(\.\d+)?$/;

interface CookieJar {
  getAll(): { name: string }[];
  set(name: string, value: string, options: object): unknown;
}

/** Signs this browser out without help from the provider. */
export function clearSessionCookies(jar: CookieJar) {
  for (const { name } of jar.getAll()) {
    if (SESSION_COOKIE.test(name)) jar.set(name, "", { ...sessionCookieOptions(), maxAge: 0 });
  }
}
