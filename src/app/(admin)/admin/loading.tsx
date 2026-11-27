import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";

const block = "rounded-control bg-surface-container-high skeleton-shimmer";

/** Shaped like a staff list page: title, figures, then table rows. */
export default function AdminLoading() {
  return (
    <AdminPageLayout>
      <div role="status" aria-label="Loading the page" className="flex flex-col gap-6">
        <div className="space-y-2">
          <div className={`h-8 w-56 ${block}`} />
          <div className={`h-4 w-80 max-w-full ${block}`} />
        </div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-control border border-outline-variant bg-outline-variant/40 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-2 bg-surface-container-lowest px-4 py-3">
              <div className={`h-3 w-20 ${block}`} />
              <div className={`h-6 w-12 ${block}`} />
            </div>
          ))}
        </div>
        <div className="overflow-hidden rounded-control border border-outline-variant bg-surface-container-lowest">
          <div className="border-b border-outline-variant/60 p-3">
            <div className={`h-10 w-80 max-w-full ${block}`} />
          </div>
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-6 border-b border-outline-variant/40 px-4 py-4 last:border-b-0"
            >
              <div className={`h-4 w-40 ${block}`} />
              <div className={`h-4 w-24 ${block}`} />
              <div className={`hidden h-4 w-24 sm:block ${block}`} />
              <div className={`ml-auto h-8 w-20 ${block}`} />
            </div>
          ))}
        </div>
        <span className="sr-only">Loading…</span>
      </div>
    </AdminPageLayout>
  );
}
