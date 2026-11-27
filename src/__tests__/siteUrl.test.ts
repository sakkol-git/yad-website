import { afterEach, describe, expect, it, vi } from "vitest";
import { getSiteUrl } from "@/lib/site-url";

describe("getSiteUrl", () => {
  afterEach(() => vi.unstubAllEnvs());

  const env = (site: string, vercel: string, mode = "production") => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", site);
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", vercel);
    vi.stubEnv("NODE_ENV", mode);
  };

  it("prefers the configured address and drops trailing slashes", () => {
    env("https://yadkh.org/", "x.vercel.app");
    expect(getSiteUrl()).toBe("https://yadkh.org");
  });

  it("uses the Vercel production domain when nothing is configured", () => {
    env("", "yad-website.vercel.app");
    expect(getSiteUrl()).toBe("https://yad-website.vercel.app");
  });

  it("refuses to guess in production elsewhere", () => {
    env("", "");
    expect(() => getSiteUrl()).toThrow();
  });

  it("falls back to localhost in development", () => {
    env("", "", "development");
    expect(getSiteUrl()).toBe("http://localhost:3000");
  });
});
