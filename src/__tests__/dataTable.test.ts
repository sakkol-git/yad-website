import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { DataTable } from "@/shared/components/ui/DataTable";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams({ search: "active records", page: "2" }),
  usePathname: () => "/admin/records",
  useRouter: () => ({ push: vi.fn() }),
}));

interface Row {
  name: string;
}

function renderTable(data: Row[], count: number, page: number) {
  return renderToStaticMarkup(
    createElement(DataTable<Row>, {
      columns: [{ header: "Name", accessorKey: "name" }],
      data,
      keyExtractor: (row) => row.name,
      count,
      page,
      emptyMessage: "No records match.",
    }),
  );
}

describe("results pagination", () => {
  it("preserves applied search and only offers available page links", () => {
    const markup = renderTable([{ name: "Example" }], 11, 1);
    expect(markup).toContain('href="?search=active+records&amp;page=2"');
    expect(markup).not.toContain('aria-label="Previous page"');
    expect(markup).toContain("Page 1 of 2");
  });

  it("offers recovery when records exist but the requested page is empty", () => {
    const markup = renderTable([], 25, 99);
    expect(markup).toContain("No results on this page.");
    expect(markup).toContain('href="?search=active+records&amp;page=3"');
    expect(markup).not.toContain("Showing");
  });

  it("distinguishes an empty result set from a page that is unavailable", () => {
    const markup = renderTable([], 0, 1);
    expect(markup).toContain("No records match.");
    expect(markup).not.toContain("Go to a results page");
  });
});
