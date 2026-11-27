import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ReportsTable } from "@/app/(admin)/admin/reports/ReportsTable";
import type { Database } from "@/shared/types/supabase";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
vi.mock("@/server/actions/report.actions", () => ({
  uploadReportAction: vi.fn(),
  updateReportAction: vi.fn(),
  deleteReportAction: vi.fn(),
}));

type Report = Database["public"]["Tables"]["annual_reports"]["Row"];

function renderReports(initialReports: Report[], currentPage = 1, totalPages = 1) {
  return renderToStaticMarkup(
    createElement(ReportsTable, { initialReports, currentPage, totalPages, search: "annual" }),
  );
}

describe("staff report browsing", () => {
  it("renders a PDF as a link and retains the applied search when paging", () => {
    const report = {
      id: "fixture-report",
      title: "Annual Report",
      year: 2025,
      file_url: "https://example.com/report.pdf",
      file_path: null,
      file_size_bytes: 2048,
      created_at: "2025-12-31T00:00:00Z",
    } satisfies Report;

    const markup = renderReports([report], 1, 2);
    expect(markup).toMatch(/<a[^>]*href="https:\/\/example.com\/report.pdf"[^>]*>View PDF<\/a>/);
    expect(markup).toContain('href="/admin/reports?page=2&amp;search=annual"');
    expect(markup).not.toContain('href="#"');
  });

  it("offers a link back to a nonempty page and labels a filtered empty state", () => {
    expect(renderReports([], 5, 2)).toContain('href="/admin/reports?page=2&amp;search=annual"');
    expect(renderReports([])).toContain("No reports match this search.");
  });
});
