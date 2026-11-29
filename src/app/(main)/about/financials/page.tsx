import { Metadata } from "next";
import { Suspense } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { CalmHeading } from "@/shared/components/editorial";

export const metadata: Metadata = {
  title: "Financial Transparency | YAD Cambodia",
  description: "Review our annual reports, fund allocations, and financial transparency.",
};

import { getReports } from "@/server/public-data";

async function AnnualReportsList() {
  const reports = await getReports().catch(() => null);

  if (reports === null)
    return <p role="status">Annual reports could not be loaded. Please try again later.</p>;

  if (reports.length > 0) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report) => (
          <Card
            key={report.id}
            className="bg-surface border border-outline-variant/30 hover:border-outline transition-colors shadow-sm rounded-md"
          >
            <CardHeader>
              <CardTitle className="text-primary text-xl font-normal">{report.title}</CardTitle>
              <CardDescription className="text-on-surface-variant uppercase tracking-widest text-xs font-bold mt-1">
                FY {report.year}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {report.file_url ? (
                <Button asChild variant="outline">
                  <a
                    href={report.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Download PDF: ${report.title}, FY ${report.year}`}
                  >
                    Download PDF
                  </a>
                </Button>
              ) : (
                <p>PDF unavailable</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-8 text-center">
      <span
        aria-hidden="true"
        className="material-symbols-outlined text-4xl text-on-surface-variant mb-4"
      >
        description
      </span>
      <h3 className="font-headline-sm text-on-surface mb-2">Reports Coming Soon</h3>
      <p className="text-on-surface-variant mb-4 font-normal">
        We are currently finalizing our audited financial reports for the recent fiscal years.
      </p>
      <p className="text-xs text-on-surface-variant uppercase tracking-widest">
        *Historical Annual General Reports for 2015 and 2017 are available upon request for legacy
        transparency.
      </p>
    </div>
  );
}

function ReportsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3].map((i) => (
        <Card key={i} className="bg-surface border border-outline-variant/30 shadow-sm rounded-md">
          <CardHeader>
            <div className="h-6 bg-surface-variant/30 rounded-control w-3/4 motion-safe:animate-pulse mb-2"></div>
            <div className="h-4 bg-surface-variant/30 rounded-control w-1/4 motion-safe:animate-pulse"></div>
          </CardHeader>
          <CardContent>
            <div className="h-10 bg-surface-variant/30 rounded-control w-full motion-safe:animate-pulse"></div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function FinancialsPage() {
  return (
    <main className="pb-section-gap bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-container-max">
        <CalmHeading
          className="mx-auto mb-12 max-w-4xl pt-32 lg:pt-40"
          kicker="Transparency"
          title="Financial Transparency."
          intro="We believe in radical transparency. Track how every dollar is invested to empower Cambodian youth."
        />

        {/* Content Section */}
        <div className="max-w-4xl mx-auto">
          {/* Fund Allocation Section — Interactive Donut */}
          {/* Annual Reports Section */}
          <section className="mb-24">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-2xl font-semibold text-primary">Annual Reports</h2>
              <div className="flex-1 h-[1px] bg-outline-variant/30" />
            </div>
            <p className="text-xl text-on-surface-variant font-normal leading-relaxed tracking-tight mb-12">
              Download our comprehensive annual reports to see detailed breakdowns of our
              financials, impact metrics, and stories from the field.
            </p>

            <Suspense fallback={<ReportsSkeleton />}>
              <AnnualReportsList />
            </Suspense>
          </section>
        </div>
      </div>
    </main>
  );
}
