"use client";

import { useState } from "react";
import { deleteReportAction } from "@/server/actions/report.actions";
import { ConfirmationDialog } from "@/shared/components/admin/feedback/ConfirmationDialog";
import { toast } from "sonner";
import { Database } from "@/shared/types/supabase";

type Report = Database["public"]["Tables"]["annual_reports"]["Row"];

export function DeleteModal({
  report,
  onClose,
  onSuccess,
}: {
  report: Report;
  onClose: () => void;
  onSuccess: (id: string) => void;
}) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    const result = await deleteReportAction(report.id);
    if (!result.success) {
      toast.error(result.error ?? "Delete failed.");
    } else {
      toast.success("Report deleted.");
      onSuccess(report.id);
    }
    setIsDeleting(false);
  };

  return (
    <ConfirmationDialog
      isOpen
      isDestructive
      isLoading={isDeleting}
      onClose={onClose}
      onConfirm={handleDelete}
      title="Delete report?"
      description={`Delete ${report.title} (${report.year}) and its PDF permanently?`}
      confirmText="Delete report"
    />
  );
}
