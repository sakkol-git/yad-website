"use client";

import { Button } from "@/shared/components/ui/Button";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <AdminPageLayout>
      <section
        aria-labelledby="staff-load-error"
        className="max-w-prose space-y-3 rounded-control border border-error/40 bg-surface-container-lowest p-6"
      >
        <h1 id="staff-load-error" className="text-base font-bold text-on-surface">
          This staff page couldn't be loaded
        </h1>
        <p className="text-sm text-on-surface-variant">
          Try loading the page again, or choose another section from the menu.
        </p>
        <Button size="md" variant="primary" onClick={reset}>
          Try again
        </Button>
      </section>
    </AdminPageLayout>
  );
}
