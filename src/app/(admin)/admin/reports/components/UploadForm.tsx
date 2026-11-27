"use client";

import { z } from "zod";
import { uploadReportAction } from "@/server/actions/report.actions";
import { uploadReportSchema, validateReportFile } from "@/server/validators/report.schema";
import { FormField } from "@/shared/components/admin/forms/FormField";
import { StaffFormDialog } from "@/shared/components/admin/forms/StaffFormDialog";
import { useStaffForm } from "@/shared/components/admin/forms/useStaffForm";
import { FileInput } from "@/shared/components/admin/forms/SpecialInputs";
import { FormInput } from "@/shared/components/ui/FormInput";

const uploadSchema = uploadReportSchema.extend({
  file: z.any().superRefine((file, ctx) => {
    const problem = validateReportFile(file instanceof File ? file : null);
    if (problem) ctx.addIssue({ code: "custom", message: problem });
  }),
});

const LABELS = { title: "Title", year: "Year", file: "PDF file" };

/** "Add report" dialog: title, year and the PDF. */
export function UploadForm({ open, onClose }: { open: boolean; onClose: () => void }) {
  const form = useStaffForm({
    schema: uploadSchema,
    prepare: (values) => ({ ...values, year: values.year === "" ? NaN : Number(values.year) }),
    successMessage: "Report added",
    onSuccess: onClose,
    onSubmit: (_values, formData) => uploadReportAction(formData),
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
        <FileInput name="file" accept="application/pdf,.pdf" required />
      </FormField>
    </StaffFormDialog>
  );
}
