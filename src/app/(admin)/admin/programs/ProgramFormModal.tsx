"use client";

import { z } from "zod";
import {
  createProgramAction,
  updateProgramAction,
  ProgramFormData,
} from "@/server/actions/program.actions";
import { FormField } from "@/shared/components/admin/forms/FormField";
import { StaffFormDialog } from "@/shared/components/admin/forms/StaffFormDialog";
import { useStaffForm } from "@/shared/components/admin/forms/useStaffForm";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormSelect } from "@/shared/components/ui/FormSelect";
import { FormTextarea } from "@/shared/components/ui/FormTextarea";

// Stricter than the server: staff must give a start date, and the image must be a full link.
const programSchema = z.object({
  title: z.string().trim().min(1, "Enter a program title"),
  description: z.string().trim().min(1, "Enter a short description"),
  category: z.string().trim().min(1, "Enter a category"),
  status: z.enum(["Upcoming", "Active", "Completed", "Archived"]),
  start_date: z.string().min(1, "Choose a start date"),
  end_date: z.string().optional(),
  beneficiaries_count: z.number({ error: "Enter a number" }).int().min(0, "Enter 0 or more"),
  image_url: z
    .url({ error: "Enter a full link starting with https://" })
    .optional()
    .or(z.literal("")),
});

const LABELS = {
  title: "Program title",
  description: "Description",
  category: "Category",
  status: "Status",
  start_date: "Start date",
  end_date: "End date",
  beneficiaries_count: "People reached",
  image_url: "Image link",
};

export function ProgramFormModal({
  initialData,
  onClose,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initialData: any;
  onClose: () => void;
}) {
  const editing = initialData?.id ? initialData : null;
  const form = useStaffForm({
    schema: programSchema,
    prepare: (values) => ({
      ...values,
      beneficiaries_count:
        values.beneficiaries_count === "" ? 0 : Number(values.beneficiaries_count),
    }),
    successMessage: editing ? "Changes saved" : "Program added",
    onSuccess: onClose,
    onSubmit: (values) => {
      const data = {
        ...values,
        end_date: values.end_date || null,
        image_url: values.image_url || null,
      } as ProgramFormData;
      return editing ? updateProgramAction({ id: editing.id, data }) : createProgramAction(data);
    },
  });
  const id = form.fieldId;

  return (
    <StaffFormDialog
      open
      onClose={onClose}
      title={editing ? `Edit ${editing.title}` : "Add program"}
      submitLabel={editing ? "Save changes" : "Add program"}
      form={form}
      labels={LABELS}
    >
      <FormField label={LABELS.title} htmlFor={id("title")} error={form.errors.title}>
        <FormInput inputSize="md" name="title" required defaultValue={initialData?.title ?? ""} />
      </FormField>

      <FormField
        label={LABELS.description}
        htmlFor={id("description")}
        error={form.errors.description}
      >
        <FormTextarea
          inputSize="md"
          name="description"
          rows={3}
          required
          defaultValue={initialData?.description ?? ""}
        />
      </FormField>

      <div className="grid gap-5 md:grid-cols-2">
        <FormField
          label={LABELS.category}
          htmlFor={id("category")}
          description="For example: education, health"
          error={form.errors.category}
        >
          <FormInput
            inputSize="md"
            name="category"
            required
            defaultValue={initialData?.category ?? ""}
          />
        </FormField>
        <FormField label={LABELS.status} htmlFor={id("status")} error={form.errors.status}>
          <FormSelect inputSize="md" name="status" defaultValue={initialData?.status ?? "Upcoming"}>
            <option value="Upcoming">Upcoming</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
            <option value="Archived">Archived</option>
          </FormSelect>
        </FormField>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <FormField
          label={LABELS.start_date}
          htmlFor={id("start_date")}
          error={form.errors.start_date}
        >
          <FormInput
            inputSize="md"
            name="start_date"
            type="date"
            required
            defaultValue={initialData?.start_date?.split("T")[0] ?? ""}
          />
        </FormField>
        <FormField
          label={LABELS.end_date}
          htmlFor={id("end_date")}
          error={form.errors.end_date}
          optional
        >
          <FormInput
            inputSize="md"
            name="end_date"
            type="date"
            defaultValue={initialData?.end_date?.split("T")[0] ?? ""}
          />
        </FormField>
      </div>

      <FormField
        label={LABELS.beneficiaries_count}
        htmlFor={id("beneficiaries_count")}
        error={form.errors.beneficiaries_count}
      >
        <FormInput
          inputSize="md"
          name="beneficiaries_count"
          type="number"
          min={0}
          inputMode="numeric"
          className="tabular-nums sm:max-w-40"
          defaultValue={initialData?.beneficiaries_count ?? 0}
        />
      </FormField>

      <FormField
        label={LABELS.image_url}
        htmlFor={id("image_url")}
        description="A web address starting with https://"
        error={form.errors.image_url}
        optional
      >
        <FormInput
          inputSize="md"
          name="image_url"
          type="url"
          placeholder="https://"
          defaultValue={initialData?.image_url ?? ""}
        />
      </FormField>
    </StaffFormDialog>
  );
}
