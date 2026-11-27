import { describe, expect, it } from "vitest";
import { safeRedirectPath } from "@/lib/safe-redirect";

describe("safeRedirectPath", () => {
  it("keeps same-site paths", () => {
    expect(safeRedirectPath("/portal/dashboard?a=1#b", "/x")).toBe("/portal/dashboard?a=1#b");
  });

  it.each([
    "@evil.com",
    ".evil.com",
    "//evil.com",
    "/\\evil.com",
    "https://evil.com",
    "javascript:alert(1)",
    "/\t/evil.com",
    "/\n/evil.com",
    "/..//evil.com",
    "",
  ])("rejects %j", (value) => {
    expect(safeRedirectPath(value, "/safe")).toBe("/safe");
  });

  it("falls back when missing", () => {
    expect(safeRedirectPath(null, "/safe")).toBe("/safe");
  });
});
