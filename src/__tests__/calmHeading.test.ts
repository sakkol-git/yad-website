import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CalmHeading } from "@/shared/components/editorial/CalmHeading";

describe("CalmHeading", () => {
  it("renders one readable heading in the server HTML without animation", () => {
    const html = renderToStaticMarkup(
      createElement(CalmHeading, {
        kicker: "Account",
        title: "Choose a new password",
        intro: "Use your email link to continue.",
      }),
    );
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toContain("Choose a new password</h1>");
    expect(html).toContain("Use your email link to continue.");
    expect(html).toContain('aria-hidden="true"');
    expect(html).not.toContain("data-reveal");
  });

  it("escapes supplied text rather than rendering it as markup", () => {
    const html = renderToStaticMarkup(
      createElement(CalmHeading, {
        kicker: "Account",
        title: "<script>alert(1)</script>",
      }),
    );
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
  });
});
