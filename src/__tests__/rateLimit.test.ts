import { describe, expect, it } from "vitest";
import { getClientIp, rateLimitByIP } from "@/lib/rateLimit";

describe("rateLimitByIP (in-memory)", () => {
  it("allows up to the limit then blocks", async () => {
    const id = `t:${Math.random()}`;
    expect((await rateLimitByIP(id, 2, "1m")).success).toBe(true);
    expect((await rateLimitByIP(id, 2, "1m")).success).toBe(true);
    const blocked = await rateLimitByIP(id, 2, "1m");
    expect(blocked.success).toBe(false);
    expect(blocked.remaining).toBe(0);
  });

  it("tracks identifiers independently", async () => {
    const a = `a:${Math.random()}`;
    await rateLimitByIP(a, 1, "1m");
    expect((await rateLimitByIP(a, 1, "1m")).success).toBe(false);
    expect((await rateLimitByIP(`b:${Math.random()}`, 1, "1m")).success).toBe(true);
  });

  it("rejects invalid windows", async () => {
    await expect(rateLimitByIP("x", 1, "soon")).rejects.toThrow();
  });
});

describe("getClientIp", () => {
  it("prefers platform headers over spoofable x-forwarded-for first hop", () => {
    const h = new Headers({ "x-forwarded-for": "6.6.6.6, 1.2.3.4", "x-real-ip": "9.9.9.9" });
    expect(getClientIp(h)).toBe("9.9.9.9");
  });
  it("uses the last (proxy-appended) XFF hop as fallback", () => {
    expect(getClientIp(new Headers({ "x-forwarded-for": "6.6.6.6, 1.2.3.4" }))).toBe("1.2.3.4");
  });
  it("falls back to anonymous", () => {
    expect(getClientIp(new Headers())).toBe("anonymous");
  });
});
