import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import GlobalError from "@/app/global-error";

describe("root failure fallback", () => {
  it("provides a complete readable document without leaking error details", () => {
    const html = renderToStaticMarkup(
      createElement(GlobalError, {
        error: new Error("Private diagnostic details"),
        reset: vi.fn(),
      }),
    );
    expect(html).toContain('<html lang="en">');
    expect(html).toContain("Something Went Wrong</h1>");
    expect(html).toContain("Refresh Page</button>");
    expect(html).not.toContain("Private diagnostic details");
    expect(html).not.toContain("material-symbols");
    expect(html).not.toContain("var(--");
  });
});
