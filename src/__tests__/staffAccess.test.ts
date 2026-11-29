import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { staffRedirectPath } from "@/lib/staff-access";
import { homePathFor } from "@/server/permissions/roles";

const mocks = vi.hoisted(() => ({
  signIn: vi.fn(),
  signOut: vi.fn(),
  getUser: vi.fn(),
  role: vi.fn(),
  exchange: vi.fn(),
  updateUser: vi.fn(),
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
vi.mock("@/lib/logger", () => ({ logger: { info: vi.fn(), error: vi.fn() } }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
vi.mock("@/lib/rateLimit", () => ({
  getClientIp: () => "local-test",
  rateLimitByIP: async () => ({ success: true }),
}));

import { AuthService } from "@/server/services/auth.service";
import { login, register, loginWithGoogle, updatePassword } from "@/server/actions/auth.actions";
import { updateSession } from "@/shared/lib/supabase/middleware";
import { GET as callback } from "@/app/auth/callback/route";
import { GET as authRedirect } from "@/app/auth/redirect/route";
import { getUserBookings, signUpForEventAction } from "@/server/actions/portal.actions";

function client() {
  return {
    auth: {
      signInWithPassword: mocks.signIn,
      signOut: mocks.signOut,
      getUser: mocks.getUser,
      exchangeCodeForSession: mocks.exchange,
      updateUser: mocks.updateUser,
    },
    from: () => ({
      select: () => ({ eq: () => ({ single: mocks.role, maybeSingle: mocks.role }) }),
    }),
  };
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.createClient.mockImplementation(client);
  mocks.signIn.mockResolvedValue({ data: { user: { id: "staff-test" } }, error: null });
  mocks.signOut.mockResolvedValue({ error: null });
  mocks.getUser.mockResolvedValue({ data: { user: { id: "staff-test" } }, error: null });
  mocks.role.mockResolvedValue({ data: { role: "admin" }, error: null });
  mocks.exchange.mockResolvedValue({ error: null });
  mocks.updateUser.mockResolvedValue({ error: null });
});

describe("staff-only sign in", () => {
  it.each(["admin", "manager"])("accepts existing %s staff", async (role) => {
    mocks.role.mockResolvedValue({ data: { role }, error: null });
    expect(await login({ email: "staff@example.com", password: "test-password" })).toEqual({
      success: true,
      targetUrl: "/admin/dashboard",
    });
    expect(mocks.signOut).not.toHaveBeenCalled();
  });

  it.each(["user", null, "unexpected"])(
    "rejects and clears a session with role %s",
    async (role) => {
      mocks.role.mockResolvedValue({ data: role ? { role } : null, error: null });
      const result = await login({ email: "member@example.com", password: "test-password" });
      expect(result.success).toBe(false);
      expect(mocks.signOut).toHaveBeenCalledWith({ scope: "local" });
    },
  );

  it("clears a newly issued session if its role cannot be verified", async () => {
    mocks.role.mockResolvedValue({ data: null, error: { code: "unavailable" } });
    expect((await login({ email: "staff@example.com", password: "test-password" })).success).toBe(
      false,
    );
    expect(mocks.signOut).toHaveBeenCalledWith({ scope: "local" });
  });

  it("does not look up roles after invalid credentials", async () => {
    mocks.signIn.mockResolvedValue({
      data: { user: null },
      error: new Error("Invalid credentials"),
    });
    expect((await login({ email: "staff@example.com", password: "bad" })).success).toBe(false);
    expect(mocks.role).not.toHaveBeenCalled();
  });

  it("reports session cleanup failure instead of accepting the session", async () => {
    mocks.role.mockResolvedValue({ data: null, error: null });
    const failure = new Error("Sign-out unavailable");
    mocks.signOut.mockResolvedValue({ error: failure });
    // The service receives the same structural client contract as Supabase.
    await expect(
      new AuthService().login(client() as never, "staff@example.com", "password"),
    ).rejects.toBe(failure);
  });

  it("disables public registration and Google registration without provider calls", async () => {
    expect(
      (
        await register({
          first_name: "Test",
          last_name: "Member",
          email: "test@example.com",
          password: "password",
          confirmPassword: "password",
        })
      ).success,
    ).toBe(false);
    expect((await loginWithGoogle()).success).toBe(false);
    expect(mocks.createClient).not.toHaveBeenCalled();
  });

  it("allows a staff recovery session to update its password", async () => {
    expect(await updatePassword("new-password", "new-password")).toEqual({ success: true });
    expect(mocks.updateUser).toHaveBeenCalledWith({ password: "new-password" });
  });

  it("rejects password updates from a non-staff recovery session", async () => {
    mocks.role.mockResolvedValue({ data: { role: "user" }, error: null });
    expect(await updatePassword("new-password", "new-password")).toEqual({
      success: false,
      error: "Staff access is required.",
    });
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
  it("preserves a staff deep link and sends non-staff home", () => {
    expect(staffRedirectPath("/admin/reports?year=2026")).toBe("/admin/reports?year=2026");
    expect(homePathFor("user")).toBe("/");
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
  it("does not bounce non-staff between login and the role router", async () => {
    mocks.role.mockResolvedValue({ data: { role: "user" }, error: null });
    expect(
      (await updateSession(new NextRequest("https://yadkh.org/login"))).headers.get("location"),
    ).toBeNull();
    expect(
      (await authRedirect(new Request("https://yadkh.org/auth/redirect"))).headers.get("location"),
    ).toBe("https://yadkh.org/login?error=staff_only");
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
  it("allows staff recovery callbacks and rejects non-staff callbacks", async () => {
    const request = new Request(
      "https://yadkh.org/auth/callback?code=fixture&next=/auth/reset-password",
    );
    expect((await callback(request)).headers.get("location")).toBe(
      "https://yadkh.org/auth/reset-password",
    );
    mocks.role.mockResolvedValue({ data: { role: "user" }, error: null });
    expect((await callback(request)).headers.get("location")).toBe(
      "https://yadkh.org/login?error=staff_only",
    );
    expect(mocks.signOut).toHaveBeenCalledWith({ scope: "local" });
  });
  it("rejects retired portal actions without reading or changing records", async () => {
    await expect(getUserBookings()).rejects.toThrow("member portal is no longer available");
    expect((await signUpForEventAction("fixture")).error).toContain("no longer available");
    expect(mocks.createClient).not.toHaveBeenCalled();
  });
});
