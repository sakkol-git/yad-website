import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

// The real Supabase libraries run here; only the provider's network replies are stood in.
const jar = vi.hoisted(() => ({
  values: new Map<string, string>(),
  writes: [] as { name: string; value: string; options: Record<string, unknown> }[],
}));
vi.mock("next/headers", () => ({
  headers: async () => new Headers(),
  cookies: async () => ({
    getAll: () => [...jar.values].map(([name, value]) => ({ name, value })),
    set: (name: string, value: string, options: Record<string, unknown>) => {
      jar.writes.push({ name, value, options });
      if (value) jar.values.set(name, value);
      else jar.values.delete(name);
    },
  }),
}));
vi.mock("@/lib/site-url", () => ({ getSiteUrl: () => "https://yadkh.org" }));
vi.mock("@/lib/logger", () => ({ logger: { info: vi.fn(), error: vi.fn() } }));

import { logout } from "@/server/actions/auth.actions";
import { createClient } from "@/shared/lib/supabase/server";
import { updateSession } from "@/shared/lib/supabase/middleware";

const SESSION = "sb-project-auth-token";
const PROTECTED = { httpOnly: true, secure: true, sameSite: "lax", path: "/" };
const user = { id: "staff-test", aud: "authenticated", email: "staff@example.test" };

function session(secondsLeft: number) {
  return {
    access_token: "header.payload.signature",
    refresh_token: "refresh-fixture",
    token_type: "bearer",
    expires_in: secondsLeft,
    expires_at: Math.floor(Date.now() / 1000) + secondsLeft,
    user,
  };
}

const stored = (secondsLeft: number) =>
  "base64-" + Buffer.from(JSON.stringify(session(secondsLeft))).toString("base64url");

let logoutStatus = 204;
const providerCalls: string[] = [];

beforeEach(() => {
  jar.values.clear();
  jar.writes.length = 0;
  providerCalls.length = 0;
  logoutStatus = 204;
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://project.supabase.co");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "anon-fixture");
  vi.stubGlobal("fetch", async (input: string | URL) => {
    const url = new URL(String(input));
    providerCalls.push(url.pathname + url.search);
    if (url.pathname === "/auth/v1/token") return Response.json(session(3600));
    if (url.pathname === "/auth/v1/user") return Response.json(user);
    if (logoutStatus === 204) return new Response(null, { status: 204 });
    return Response.json({ message: "unavailable" }, { status: logoutStatus });
  });
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("staff session cookies", () => {
  it("are protected from the first sign-in", async () => {
    jar.values.set(
      `${SESSION}-code-verifier`,
      "base64-" + Buffer.from(JSON.stringify("verifier-fixture")).toString("base64url"),
    );
    const supabase = await createClient();
    expect((await supabase.auth.exchangeCodeForSession("code-fixture")).error).toBeNull();

    const written = jar.writes.filter((write) => write.name === SESSION && write.value);
    expect(written.length).toBeGreaterThan(0);
    for (const write of written) expect(write.options).toMatchObject(PROTECTED);
  });

  it("stay protected when the proxy refreshes them", async () => {
    const request = new NextRequest("https://yadkh.org/admin/dashboard", {
      headers: { cookie: `${SESSION}=${stored(-60)}` },
    });
    const response = await updateSession(request);

    expect(providerCalls).toContain("/auth/v1/token?grant_type=refresh_token");
    expect(response.cookies.get(SESSION)).toMatchObject(PROTECTED);
  });
});

describe("staff sign out", () => {
  it("ends the session with the provider and removes the cookie", async () => {
    jar.values.set(SESSION, stored(3600));
    await expect(logout()).rejects.toThrow("NEXT_REDIRECT");

    expect(providerCalls).toContain("/auth/v1/logout?scope=global");
    expect(jar.values.has(SESSION)).toBe(false);
  });

  it("still signs this browser out when the provider fails", async () => {
    logoutStatus = 500;
    jar.values.set(`${SESSION}.0`, stored(3600).slice(0, 100));
    jar.values.set(`${SESSION}.1`, stored(3600).slice(100));
    jar.values.set("unrelated", "kept");
    await expect(logout()).rejects.toThrow("NEXT_REDIRECT");

    expect(providerCalls).toContain("/auth/v1/logout?scope=global");
    expect([...jar.values.keys()]).toEqual(["unrelated"]);
    expect(jar.writes.at(-1)?.options).toMatchObject({ ...PROTECTED, maxAge: 0 });
  });
});
