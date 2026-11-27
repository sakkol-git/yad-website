import { describe, expect, it } from "vitest";
import { matchOption, parsePage, sanitizeSearch } from "@/lib/query";
import { summarizeDonations } from "@/server/services/donation-metrics";

describe("query helpers", () => {
  it.each([undefined, "", "abc", "-1", "1.5", "0", "999999999"])("treats page %j as 1", (v) => {
    expect(parsePage(v)).toBe(1);
  });

  it("removes characters that would change a PostgREST filter", () => {
    expect(sanitizeSearch("a,email.ilike.%x%),(b")).toBe("a email.ilike. x b");
    expect(sanitizeSearch(" (),% ")).toBeUndefined();
  });

  it("matches filter options regardless of case and rejects unknown ones", () => {
    const options = ["Pending Payment", "Completed"] as const;
    expect(matchOption("pending payment", options)).toBe("Pending Payment");
    expect(matchOption("khqr", options)).toBeUndefined();
  });
});

describe("summarizeDonations", () => {
  const row = (method: string, created_at: string, status = "Completed") => ({
    amount: "10",
    status,
    method,
    created_at,
  });

  it("counts both card spellings and only this month of this year", () => {
    const result = summarizeDonations(
      [
        row("Stripe", "2026-11-02T00:00:00Z"),
        row("card", "2025-11-02T00:00:00Z"),
        row("KHQR", "2026-10-31T00:00:00Z"),
        row("khqr", "2026-11-03T00:00:00Z", "Processing"),
      ],
      new Date("2026-11-27T00:00:00Z"),
    );
    expect(result.cardRevenue).toBe(20);
    expect(result.khqrRevenue).toBe(10);
    expect(result.monthlyRevenue).toBe(10);
    expect(result.pendingCount).toBe(1);
  });
});
