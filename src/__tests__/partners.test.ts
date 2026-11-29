import { describe, expect, it } from "vitest";
import { PARTNERSHIP_TYPES, partnerFilters, partnerType } from "@/shared/constants/partners";

describe("public partner filters", () => {
  it("shows the type staff saved", () => {
    for (const type of PARTNERSHIP_TYPES) expect(partnerType(type)).toBe(type);
    expect(partnerType(" ngo ")).toBe("NGO");
    expect(partnerType("Media Partner")).toBe("Media Partner");
  });

  it("gives a partner without a saved type no type", () => {
    expect(partnerType(null)).toBeNull();
    expect(partnerType("   ")).toBeNull();
  });

  it("offers only the types that partners have, once each", () => {
    expect(partnerFilters(["University", null, "NGO", "University"])).toEqual([
      "NGO",
      "University",
    ]);
    expect(partnerFilters(["Media Partner", "media partner"])).toEqual(["Media Partner"]);
    expect(partnerFilters([null])).toEqual([]);
  });

  it("orders listed types first, then older typed values, with Other last", () => {
    expect(partnerFilters(["Other", "Media Partner", "Foundation", "NGO"])).toEqual([
      "NGO",
      "Foundation",
      "Media Partner",
      "Other",
    ]);
  });
});
