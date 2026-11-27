"use client";

import { createDonor, updateDonor } from "@/server/actions/donor.actions";
import { donorDataSchema } from "@/server/validators/donor.schema";
import { FormField } from "@/shared/components/admin/forms/FormField";
import { StaffFormDialog } from "@/shared/components/admin/forms/StaffFormDialog";
import { useStaffForm } from "@/shared/components/admin/forms/useStaffForm";
import { MoneyInput } from "@/shared/components/admin/forms/SpecialInputs";
import { Checkbox } from "@/shared/components/admin/ui/Checkbox";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormSelect } from "@/shared/components/ui/FormSelect";
import { FormTextarea } from "@/shared/components/ui/FormTextarea";

interface Donor {
  id: string;
  name: string;
  email: string | null;
  amount: number | null;
  donation_date: string | null;
  description: string | null;
  avatar_url?: string | null;
  country?: string | null;
  is_public: boolean;
  status: string;
}

interface DonorFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  initialData?: Donor | null;
}

const LABELS = {
  name: "Donor name",
  email: "Email",
  amount: "Amount",
  donation_date: "Donation date",
  status: "Status",
  country: "Country",
  avatar_url: "Photo link",
  description: "About this donor",
};

export function DonorFormModal({ isOpen, onClose, mode, initialData }: DonorFormModalProps) {
  const editing = mode === "edit" && initialData ? initialData : null;
  const form = useStaffForm({
    schema: donorDataSchema,
    successMessage: editing ? "Changes saved" : "Donor added",
    onSuccess: onClose,
    onSubmit: (values) =>
      editing
        ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
          updateDonor({ id: editing.id, data: values as any })
        : createDonor(values),
  });
  const id = form.fieldId;

  return (
    <StaffFormDialog
      open={isOpen}
      onClose={onClose}
      title={editing ? `Edit ${editing.name}` : "Add donor"}
      submitLabel={editing ? "Save changes" : "Add donor"}
      form={form}
      labels={LABELS}
    >
      <FormField label={LABELS.name} htmlFor={id("name")} error={form.errors.name} required>
        <FormInput inputSize="md" name="name" required defaultValue={initialData?.name ?? ""} />
      </FormField>

      <FormField label={LABELS.email} htmlFor={id("email")} error={form.errors.email}>
        <FormInput
          inputSize="md"
          name="email"
          type="email"
          autoComplete="off"
          defaultValue={initialData?.email ?? ""}
        />
      </FormField>

      <div className="grid gap-5 md:grid-cols-2">
        <FormField label={LABELS.amount} htmlFor={id("amount")} error={form.errors.amount}>
          <MoneyInput name="amount" defaultValue={initialData?.amount ?? ""} />
        </FormField>
        <FormField
          label={LABELS.donation_date}
          htmlFor={id("donation_date")}
          error={form.errors.donation_date}
        >
          <FormInput
            inputSize="md"
            name="donation_date"
            type="date"
            defaultValue={initialData?.donation_date?.slice(0, 10) ?? ""}
          />
        </FormField>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <FormField label={LABELS.country} htmlFor={id("country")} error={form.errors.country}>
          <FormInput inputSize="md" name="country" defaultValue={initialData?.country ?? ""} />
        </FormField>
        <FormField label={LABELS.status} htmlFor={id("status")} error={form.errors.status}>
          <FormSelect inputSize="md" name="status" defaultValue={initialData?.status ?? "Active"}>
            <option value="Active">Active</option>
            <option value="Archived">Archived</option>
          </FormSelect>
        </FormField>
      </div>

      <Checkbox
        name="is_public"
        value="true"
        defaultChecked={initialData?.is_public ?? true}
        label="Show on the website"
        description="The donor's name appears on the public donors page."
      />

      <FormField
        label={LABELS.avatar_url}
        htmlFor={id("avatar_url")}
        description="A web address starting with https://"
        error={form.errors.avatar_url}
      >
        <FormInput
          inputSize="md"
          name="avatar_url"
          type="url"
          placeholder="https://"
          defaultValue={initialData?.avatar_url ?? ""}
        />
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
          defaultValue={initialData?.description ?? ""}
        />
      </FormField>
    </StaffFormDialog>
  );
}
