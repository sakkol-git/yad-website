"use client";

import { uploadReportAction } from "@/server/actions/report.actions";
import { newReportSchema } from "@/server/validators/report.schema";
import { FormField } from "@/shared/components/admin/forms/FormField";
import { StaffFormDialog } from "@/shared/components/admin/forms/StaffFormDialog";
import { useStaffForm } from "@/shared/components/admin/forms/useStaffForm";
import { DocumentUploadField } from "@/shared/components/admin/forms/MediaFields";
import { FormInput } from "@/shared/components/ui/FormInput";

const LABELS = { title: "Title", year: "Year", file: "PDF file" };

/** "Add report" dialog: title, year and the PDF. */
export function UploadForm({ open, onClose }: { open: boolean; onClose: () => void }) {
  const form = useStaffForm({
    schema: newReportSchema,
    prepare: (values) => ({ ...values, year: values.year === "" ? NaN : Number(values.year) }),
    successMessage: "Report added",
    onSuccess: onClose,
    onSubmit: (values) =>
      uploadReportAction({
        title: String(values.title ?? ""),
        year: Number(values.year),
        file: String(values.file ?? ""),
      }),
  });
  const id = form.fieldId;
  return (
    <StaffFormDialog
      open={open}
      onClose={onClose}
      title="Add report"
      description="The PDF appears on the public reports page."
      submitLabel="Add report"
      pendingLabel="Uploading…"
      form={form}
      labels={LABELS}
    >
      <FormField
        label={LABELS.title}
        htmlFor={id("title")}
        description="For example: Annual impact and financial report 2025"
        error={form.errors.title}
      >
        <FormInput inputSize="md" name="title" required maxLength={200} />
      </FormField>
      <FormField label={LABELS.year} htmlFor={id("year")} error={form.errors.year}>
        <FormInput
          inputSize="md"
          name="year"
          type="number"
          inputMode="numeric"
          min={2000}
          max={new Date().getFullYear() + 1}
          required
          className="tabular-nums sm:max-w-32"
          defaultValue={new Date().getFullYear()}
        />
      </FormField>
      <FormField
        label={LABELS.file}
        htmlFor={id("file")}
        description="PDF only, up to 20 MB."
        error={form.errors.file}
      >
        <DocumentUploadField name="file" kind="report" />
      </FormField>
    </StaffFormDialog>
  );
}
