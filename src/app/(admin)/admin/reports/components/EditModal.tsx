"use client";

import { updateReportAction } from "@/server/actions/report.actions";
import { updateReportSchema } from "@/server/validators/report.schema";
import { FormField } from "@/shared/components/admin/forms/FormField";
import { StaffFormDialog } from "@/shared/components/admin/forms/StaffFormDialog";
import { useStaffForm } from "@/shared/components/admin/forms/useStaffForm";
import { FormInput } from "@/shared/components/ui/FormInput";
import { Database } from "@/shared/types/supabase";

type Report = Database["public"]["Tables"]["annual_reports"]["Row"];

const LABELS = { title: "Title", year: "Year" };

export function EditModal({ report, onClose }: { report: Report; onClose: () => void }) {
  const form = useStaffForm({
    schema: updateReportSchema,
    prepare: (values) => ({ ...values, year: values.year === "" ? NaN : Number(values.year) }),
    successMessage: "Changes saved",
    onSuccess: onClose,
    onSubmit: (_values, formData) => updateReportAction(report.id, formData),
  });
  const id = form.fieldId;
  return (
    <StaffFormDialog
      open
      onClose={onClose}
      size="sm"
      title={`Edit ${report.title}`}
      submitLabel="Save changes"
      form={form}
      labels={LABELS}
    >
      <FormField label={LABELS.title} htmlFor={id("title")} error={form.errors.title}>
        <FormInput
          inputSize="md"
          name="title"
          required
          maxLength={200}
          defaultValue={report.title}
        />
      </FormField>
      <FormField label={LABELS.year} htmlFor={id("year")} error={form.errors.year}>
        <FormInput
          inputSize="md"
          name="year"
          type="number"
          inputMode="numeric"
          required
          className="tabular-nums sm:max-w-32"
          defaultValue={report.year}
        />
      </FormField>
    </StaffFormDialog>
  );
}
