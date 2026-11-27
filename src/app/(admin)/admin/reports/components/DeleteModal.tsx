"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { deleteReportAction } from "@/server/actions/report.actions";
import { ConfirmationDialog } from "@/shared/components/admin/feedback/ConfirmationDialog";
import { Database } from "@/shared/types/supabase";

type Report = Database["public"]["Tables"]["annual_reports"]["Row"];

export function DeleteModal({ report, onClose }: { report: Report; onClose: () => void }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const result = await deleteReportAction(report.id);
      if (!result.success) {
        toast.error(result.error ?? "Couldn't delete this report. Refresh the page and try again.");
        return;
      }
      toast.success("Report deleted");
      onClose();
      router.refresh();
    } catch {
      toast.error("Couldn't delete this report. Check your connection and try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <ConfirmationDialog
      isOpen
      isDestructive
      isLoading={isDeleting}
      onClose={onClose}
      onConfirm={handleDelete}
      title={`Delete ${report.title}?`}
      description={`The ${report.year} report and its PDF are removed from the website. This can't be undone.`}
      confirmText="Delete report"
      pendingText="Deleting…"
    />
  );
}
