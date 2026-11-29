import { describe, expect, it } from "vitest";
import {
  PARTNERSHIP_TYPES,
  partnerFilters,
  partnerType,
  partnerWebsite,
} from "@/shared/constants/partners";
import { partnerDataSchema } from "@/server/validators/partner.schema";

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

describe("partner website", () => {
  it("keeps web addresses and adds https:// when it is missing", () => {
    expect(partnerWebsite("http://example.org/about?x=1")).toBe("http://example.org/about?x=1");
    expect(partnerWebsite(" www.example.org ")).toBe("https://www.example.org/");
    expect(partnerWebsite("example.org:8080/team")).toBe("https://example.org:8080/team");
  });

  it("gives no link for anything that is not a web page", () => {
    for (const value of [
      null,
      "",
      "#",
      "hello",
      "not a website",
      "javascript:alert(1)",
      "mailto:someone@example.org",
      "data:text/html,hi",
      "ftp://example.org",
    ]) {
      expect(partnerWebsite(value)).toBeNull();
    }
  });

  it("saves a tidied address, allows none and explains a wrong one", () => {
    const parse = (website_url?: string) =>
      partnerDataSchema.safeParse({ name: "Sample", website_url });
    expect(parse("example.org").data?.website_url).toBe("https://example.org/");
    expect(parse("").data?.website_url).toBeNull();
    expect(parse().data?.website_url).toBeNull();
    expect(parse("javascript:alert(1)").error?.issues[0]).toMatchObject({
      path: ["website_url"],
      message: "Enter a web address, such as https://example.org",
    });
  });
});
