import { describe, expect, it } from "vitest";
import {
  formatCount,
  formatDate,
  formatDateRange,
  formatDateTime,
  formatFileSize,
  formatMoney,
  formatRelative,
  pluralize,
} from "@/shared/lib/format";

describe("staff portal formatting", () => {
  it("shows dates in Cambodia time with a fixed format", () => {
    // 20:30 UTC is 03:30 the next day in Phnom Penh.
    expect(formatDate("2026-11-26T20:30:00Z")).toBe("27 Nov 2026");
    expect(formatDateTime("2026-11-26T20:30:00Z")).toBe("27 Nov 2026, 03:30");
    expect(formatDateRange("2026-12-03", "2026-12-05")).toBe("3 Dec 2026 to 5 Dec 2026");
  });

  it("uses a dash for missing or invalid dates", () => {
    expect(formatDate(null)).toBe("—");
    expect(formatDate("not a date")).toBe("—");
    expect(formatDate(undefined, "Never")).toBe("Never");
  });

  it("describes relative time in plain words", () => {
    const now = new Date("2026-11-27T12:00:00Z");
    expect(formatRelative("2026-11-27T11:55:00Z", now)).toBe("5 minutes ago");
    expect(formatRelative("2026-11-26T12:00:00Z", now)).toBe("yesterday");
    expect(formatRelative("2026-11-30T12:00:00Z", now)).toBe("in 3 days");
  });

  it("formats US dollars and riel", () => {
    expect(formatMoney(1250)).toBe("$1,250.00");
    expect(formatMoney("12.5", "usd")).toBe("$12.50");
    expect(formatMoney(50000, "KHR")).toMatch(/^KHR\s50,000$/);
    expect(formatMoney(null)).toBe("—");
  });

  it("formats counts, sizes and plurals", () => {
    expect(formatCount(1234)).toBe("1,234");
    expect(formatFileSize(2048)).toBe("2.0 KB");
    expect(formatFileSize(4.2 * 1024 * 1024)).toBe("4.2 MB");
    expect(pluralize(1, "booking")).toBe("1 booking");
    expect(pluralize(12, "booking")).toBe("12 bookings");
    expect(pluralize(2, "inquiry", "inquiries")).toBe("2 inquiries");
  });
});
