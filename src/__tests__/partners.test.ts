import { describe, expect, it } from "vitest";
import { CATEGORIES, PARTNERSHIP_TYPES, partnerCategory } from "@/shared/constants/partners";

describe("public partner filters", () => {
  it("puts every listed type under a filter that exists", () => {
    for (const type of PARTNERSHIP_TYPES) {
      expect(CATEGORIES).toContain(partnerCategory(type, null));
    }
  });

  it("follows the partnership type over an older stored category", () => {
    expect(partnerCategory("NGO", "Local Organizations")).toBe("NGOs");
    expect(partnerCategory("Corporate Sponsor", null)).toBe("Corporate Sponsors");
    expect(partnerCategory("University", "Corporate Sponsors")).toBe("Local Organizations");
  });

  it("keeps the stored category for records without a listed type", () => {
    expect(partnerCategory(null, "Corporate Sponsors")).toBe("Corporate Sponsors");
    expect(partnerCategory("sponsor", "International NGOs")).toBe("NGOs");
    expect(partnerCategory(null, null)).toBe("Local Organizations");
  });
});
