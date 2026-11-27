"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/Table";
import { Button } from "@/shared/components/ui/Button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/shared/components/ui/Pagination";
import {
  uploadReportAction,
  updateReportAction,
  deleteReportAction,
} from "@/server/actions/report.actions";
import { toast } from "sonner";
import { Database } from "@/shared/types/supabase";

type Report = Database["public"]["Tables"]["annual_reports"]["Row"];

/** Format bytes to human-readable string, e.g. "4.2 MB" */
function formatFileSize(bytes: number | null | undefined): string {
  if (!bytes || bytes === 0) return "PDF";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB PDF`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB PDF`;
}

import { UploadForm } from "./components/UploadForm";
import { EditModal } from "./components/EditModal";
import { DeleteModal } from "./components/DeleteModal";

// ---------------------------------------------------------------------------
// Main ReportsTable Component
// ---------------------------------------------------------------------------
export function ReportsTable({
  initialReports,
  currentPage = 1,
  totalPages = 1,
  search = "",
}: {
  initialReports: Report[];
  currentPage?: number;
  totalPages?: number;
  search?: string;
}) {
  const router = useRouter();
  const reports = initialReports;
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [editingReport, setEditingReport] = useState<Report | null>(null);
  const [deletingReport, setDeletingReport] = useState<Report | null>(null);

  const refreshData = () => {
    router.refresh();
    setShowUploadForm(false);
  };

  function pageHref(page: number) {
    const query = new URLSearchParams({ page: String(page) });
    if (search) query.set("search", search);
    return `/admin/reports?${query}`;
  }

  const handleDeleteSuccess = () => {
    setDeletingReport(null);
    router.refresh();
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-on-surface">All Reports</h2>
        <Button
          onClick={() => setShowUploadForm((v) => !v)}
          variant={showUploadForm ? "outline" : "primary"}
        >
          {showUploadForm ? "Cancel" : "Upload New Report"}
        </Button>
      </div>

      {/* Upload Form */}
      {showUploadForm && <UploadForm onSuccess={refreshData} />}

      {/* Table / Empty State */}
      {reports.length === 0 ? (
        <div className="text-center p-12 text-on-surface-variant bg-surface-container/30 rounded-md border border-dashed border-outline-variant/40">
          <span className="material-symbols-outlined text-4xl text-outline mb-3 block">
            description
          </span>
          {currentPage > totalPages && totalPages > 0 ? (
            <Button asChild variant="outline">
              <Link href={pageHref(totalPages)}>Go to the last results page</Link>
            </Button>
          ) : search ? (
            <p className="font-medium">No reports match this search.</p>
          ) : (
            <p className="font-medium">No reports have been uploaded.</p>
          )}
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Year</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>File Size</TableHead>
              <TableHead>Uploaded</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reports.map((report) => (
              <TableRow key={report.id}>
                <TableCell className="font-medium tabular-nums">{report.year}</TableCell>
                <TableCell className="max-w-xs truncate">{report.title}</TableCell>
                <TableCell className="text-on-surface-variant text-sm">
                  {formatFileSize(report.file_size_bytes)}
                </TableCell>
                <TableCell className="text-on-surface-variant text-sm">
                  {new Date(report.created_at).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-2">
                    {report.file_url && (
                      <Button asChild variant="outline" size="sm">
                        <a
                          href={report.file_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View PDF for ${report.title} (new tab)`}
                        >
                          View PDF
                        </a>
                      </Button>
                    )}
                    <Button variant="outline" size="sm" onClick={() => setEditingReport(report)}>
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      className="text-error border-error hover:bg-error-container"
                      size="sm"
                      onClick={() => setDeletingReport(report)}
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 border-t border-surface-variant pt-4">
          <Pagination>
            <PaginationContent>
              {currentPage > 1 && currentPage <= totalPages && (
                <PaginationItem>
                  <PaginationPrevious href={pageHref(currentPage - 1)} />
                </PaginationItem>
              )}
              {currentPage <= totalPages && (
                <PaginationItem aria-current="page" className="px-3 text-sm tabular-nums">
                  Page {currentPage} of {totalPages}
                </PaginationItem>
              )}
              {currentPage < totalPages && (
                <PaginationItem>
                  <PaginationNext href={pageHref(currentPage + 1)} />
                </PaginationItem>
              )}
            </PaginationContent>
          </Pagination>
        </div>
      )}

      {/* Edit Modal */}
      {editingReport && (
        <EditModal
          report={editingReport}
          onClose={() => setEditingReport(null)}
          onSuccess={() => {
            setEditingReport(null);
            router.refresh();
          }}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deletingReport && (
        <DeleteModal
          report={deletingReport}
          onClose={() => setDeletingReport(null)}
          onSuccess={handleDeleteSuccess}
        />
      )}
    </div>
  );
}
