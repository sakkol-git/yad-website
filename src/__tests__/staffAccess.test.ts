import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { staffRedirectPath } from "@/lib/staff-access";

const mocks = vi.hoisted(() => ({
  oauth: vi.fn(),
  rateLimit: vi.fn(),
  signOut: vi.fn(),
  getUser: vi.fn(),
  role: vi.fn(),
  exchange: vi.fn(),
  createClient: vi.fn(),
}));
vi.mock("@/shared/lib/supabase/server", () => ({ createClient: mocks.createClient }));
vi.mock("@supabase/ssr", () => ({
  createServerClient: (
    _url: string,
    _key: string,
    options: { cookies: { setAll: (cookies: unknown[]) => void } },
  ) => {
    options.cookies.setAll([{ name: "refresh-fixture", value: "fixture", options: { path: "/" } }]);
    return mocks.createClient();
  },
}));
vi.mock("@/lib/site-url", () => ({ getSiteUrl: () => "https://yadkh.org" }));
vi.mock("@/lib/logger", () => ({ logger: { info: vi.fn(), error: vi.fn() } }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
vi.mock("@/lib/rateLimit", () => ({
  getClientIp: () => "local-test",
  rateLimitByIP: mocks.rateLimit,
}));

import * as authActions from "@/server/actions/auth.actions";
import { loginWithGoogle } from "@/server/actions/auth.actions";
import { updateSession } from "@/shared/lib/supabase/middleware";
import { GET as callback } from "@/app/auth/callback/route";
import { getUserBookings, signUpForEventAction } from "@/server/actions/portal.actions";

function client() {
  return {
    auth: {
      signInWithOAuth: mocks.oauth,
      signOut: mocks.signOut,
      getUser: mocks.getUser,
      exchangeCodeForSession: mocks.exchange,
    },
    from: () => ({
      select: () => ({ eq: () => ({ single: mocks.role, maybeSingle: mocks.role }) }),
    }),
  };
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.createClient.mockImplementation(client);
  mocks.rateLimit.mockResolvedValue({ success: true });
  mocks.oauth.mockResolvedValue({
    data: { url: "https://provider.example/auth/v1/authorize?provider=google" },
    error: null,
  });
  mocks.signOut.mockResolvedValue({ error: null });
  mocks.getUser.mockResolvedValue({ data: { user: { id: "staff-test" } }, error: null });
  mocks.role.mockResolvedValue({ data: { role: "admin" }, error: null });
  mocks.exchange.mockResolvedValue({ error: null });
});

describe("staff-only sign in", () => {
  it("offers no password or registration action", () => {
    expect(Object.keys(authActions).sort()).toEqual(["loginWithGoogle", "logout"]);
  });
});

describe("routing for staff and retired portal", () => {
  it.each([
    "/",
    "/portal/bookings",
    "/auth/register",
    "//evil.example",
    "/admin/../portal",
    "/administrator",
  ])("does not resume %s after login", (path) => {
    expect(staffRedirectPath(path)).toBe("/admin/dashboard");
  });
  it("preserves a staff deep link", () => {
    expect(staffRedirectPath("/admin/reports?year=2026")).toBe("/admin/reports?year=2026");
  });
  it("protects staff routes using the new sign-in URL and safe return path", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: null } });
    const response = await updateSession(
      new NextRequest("https://yadkh.org/admin/reports?year=2026"),
    );
    const url = new URL(response.headers.get("location")!);
    expect(url.pathname).toBe("/login");
    expect(response.cookies.get("refresh-fixture")?.value).toBe("fixture");
    expect(url.searchParams.get("redirectedFrom")).toBe("/admin/reports?year=2026");
  });
  it.each(["/portal", "/portal/bookings", "/portal/volunteer", "/auth/register"])(
    "retires %s before any provider read",
    async (path) => {
      expect(
        (await updateSession(new NextRequest("https://yadkh.org" + path))).headers.get("location"),
      ).toBe("https://yadkh.org/");
      expect(mocks.createClient).not.toHaveBeenCalled();
    },
  );
  it("lets a signed-in non-staff visitor stay on the sign-in page", async () => {
    mocks.role.mockResolvedValue({ data: { role: "user" }, error: null });
    expect(
      (await updateSession(new NextRequest("https://yadkh.org/login"))).headers.get("location"),
    ).toBeNull();
  });
  it("sends signed-in staff to a requested admin page", async () => {
    expect(
      (
        await updateSession(
          new NextRequest("https://yadkh.org/login?redirectedFrom=/admin/reports"),
        )
      ).headers.get("location"),
    ).toBe("https://yadkh.org/admin/reports");
  });
  it("rejects retired portal actions without reading or changing records", async () => {
    await expect(getUserBookings()).rejects.toThrow("member portal is no longer available");
    expect((await signUpForEventAction("fixture")).error).toContain("no longer available");
    expect(mocks.createClient).not.toHaveBeenCalled();
  });
});

describe("staff Google OAuth", () => {
  it.each([
    [undefined, "/admin/dashboard"],
    ["/admin/reports?year=2026", "/admin/reports?year=2026"],
    ["https://evil.example", "/admin/dashboard"],
    ["/portal/bookings", "/admin/dashboard"],
  ])("starts Google with a safe callback for %s", async (requested, destination) => {
    expect(await loginWithGoogle(requested)).toEqual({
      success: true,
      targetUrl: "https://provider.example/auth/v1/authorize?provider=google",
    });
    expect(mocks.oauth).toHaveBeenCalledWith({
      provider: "google",
      options: {
        redirectTo: `https://yadkh.org/auth/callback?next=${encodeURIComponent(destination)}`,
        skipBrowserRedirect: true,
        queryParams: { prompt: "select_account" },
      },
    });
  });
  it("rate limits OAuth starts before contacting the provider", async () => {
    mocks.rateLimit.mockResolvedValue({ success: false });
    expect((await loginWithGoogle()).error).toContain("Too many attempts");
    expect(mocks.createClient).not.toHaveBeenCalled();
  });
  it.each([
    { data: { url: null }, error: null },
    { data: { url: null }, error: new Error("provider failure") },
  ])("returns a recoverable error when OAuth cannot start", async (response) => {
    mocks.oauth.mockResolvedValue(response);
    expect(await loginWithGoogle()).toEqual({
      success: false,
      error: "We couldn't start Google sign-in. Please try again.",
    });
  });
  it.each(["admin", "manager"])("admits %s after a successful code exchange", async (role) => {
    mocks.role.mockResolvedValue({ data: { role }, error: null });
    const result = await callback(
      new Request("https://yadkh.org/auth/callback?code=fixture&next=/admin/reports"),
    );
    expect(result.headers.get("location")).toBe("https://yadkh.org/admin/reports");
    expect(mocks.exchange).toHaveBeenCalledWith("fixture");
    expect(mocks.signOut).not.toHaveBeenCalled();
  });
  it.each([
    ["error=access_denied&error_code=signup_disabled", "staff_only"],
    ["error=access_denied", "auth_failed"],
    ["", "auth_failed"],
  ])("explains a callback without a code (%s)", async (query, reason) => {
    const result = await callback(new Request(`https://yadkh.org/auth/callback?${query}`));
    expect(result.headers.get("location")).toBe(`https://yadkh.org/login?error=${reason}`);
    expect(mocks.createClient).not.toHaveBeenCalled();
  });
  it("never resumes a retired password page after sign-in", async () => {
    const result = await callback(
      new Request("https://yadkh.org/auth/callback?code=fixture&next=/auth/reset-password"),
    );
    expect(result.headers.get("location")).toBe("https://yadkh.org/admin/dashboard");
  });
  it.each([
    { data: { role: "user" }, error: null },
    { data: null, error: null },
    { data: null, error: { code: "unavailable" } },
  ])("rejects callbacks without a verified staff role", async (response) => {
    mocks.role.mockResolvedValue(response);
    const result = await callback(new Request("https://yadkh.org/auth/callback?code=fixture"));
    expect(result.headers.get("location")).toBe("https://yadkh.org/login?error=staff_only");
    expect(mocks.signOut).toHaveBeenCalledWith({ scope: "local" });
  });
});
