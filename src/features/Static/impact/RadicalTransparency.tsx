import {
  Mark,
  PageHero,
  PaperCard,
  PaperChip,
  PAPER_TONES,
  type PaperTone,
} from "@/shared/components/editorial";
import type { Database } from "@/shared/types/supabase";

type Report = Database["public"]["Tables"]["annual_reports"]["Row"];

/** Format file size bytes to a display string, e.g. "4.2 MB PDF" */
function formatFileSize(bytes: number | null | undefined): string {
  if (!bytes || bytes === 0) return "PDF";
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB PDF`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB PDF`;
}

interface RadicalTransparencyProps {
  reports: Report[] | null;
}

/** Presents annual reports with their existing publication and download information. */
export function RadicalTransparency({ reports }: RadicalTransparencyProps) {
  const tones: PaperTone[] = ["butter", "sky", "paper"];

  return (
    <>
      <PageHero
        kicker="Accountability"
        title={
          <>
            Radical <Mark>Transparency</Mark>
          </>
        }
        intro={
          <div className="space-y-6">
            <p>
              Trust is the currency of systemic change. We are committed to an open-book policy,
              ensuring that our partners, donors, and the communities we serve have full visibility
              into our operations.
            </p>
            <p>
              Every year, we publish comprehensive breakdowns of our program expenditures alongside
              independent third-party audits.
            </p>
          </div>
        }
      />
      <div className="container mx-auto max-w-container-max px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {reports === null ? (
          <PaperCard as="div">
            <p role="status" className="text-on-surface-variant">
              Annual reports could not be loaded. Please try again later.
            </p>
          </PaperCard>
        ) : reports.length === 0 ? (
          <PaperCard as="div">
            <p className="text-on-surface-variant">
              No reports have been published yet. Check back soon.
            </p>
          </PaperCard>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {reports.map((doc, index) => {
              const tone = tones[index % tones.length];
              return (
                <PaperCard key={doc.id} tone={tone} className="min-w-0">
                  <div className="mb-8 flex items-center justify-between gap-4">
                    <PaperChip tone={tone}>{doc.year}</PaperChip>
                    {doc.file_url && (
                      <a
                        href={doc.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Download ${doc.title}`}
                        className="hidden size-12 shrink-0 items-center justify-center rounded-control border border-primary/30 text-primary hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:flex"
                      >
                        <span aria-hidden="true" className="material-symbols-outlined">
                          download
                        </span>
                      </a>
                    )}
                  </div>
                  <h2 className="break-words text-2xl font-semibold leading-snug text-primary">
                    {doc.file_url ? (
                      <a
                        href={doc.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-sm underline decoration-primary/30 underline-offset-4 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                        aria-label={`Download ${doc.title} (${doc.year})`}
                      >
                        {doc.title}
                      </a>
                    ) : (
                      <>
                        {doc.title} ({doc.year})
                      </>
                    )}
                  </h2>
                  <div className={`mt-auto pt-8 text-sm ${PAPER_TONES[tone].muted}`}>
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-current/20 pt-5">
                      {doc.file_url ? (
                        <>
                          <span>Published</span>
                          <span aria-hidden="true">·</span>
                          <span>{formatFileSize(doc.file_size_bytes)}</span>
                        </>
                      ) : (
                        "PDF unavailable"
                      )}
                    </p>
                  </div>
                </PaperCard>
              );
            })}
          </div>
        )}
        <p className="mt-10 flex items-start gap-3 text-sm leading-relaxed text-on-surface-variant">
          <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-base">
            info
          </span>
          Audits are conducted annually by independent third parties
        </p>
      </div>
    </>
  );
}
