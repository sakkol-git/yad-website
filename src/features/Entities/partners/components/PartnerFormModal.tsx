"use client";

import { createPartner, updatePartner } from "@/server/actions/partner.actions";
import { partnerDataSchema } from "@/server/validators/partner.schema";
import { FormField } from "@/shared/components/admin/forms/FormField";
import { StaffFormDialog } from "@/shared/components/admin/forms/StaffFormDialog";
import { useStaffForm } from "@/shared/components/admin/forms/useStaffForm";
import { ImageUploadField } from "@/shared/components/admin/forms/MediaFields";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormTextarea } from "@/shared/components/ui/FormTextarea";

interface Partner {
  id: string;
  name: string;
  contact_person: string | null;
  email: string | null;
  phone: string | null;
  partnership_type: string | null;
  notes: string | null;
  logo_url: string | null;
}

interface PartnerFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  initialData?: Partner | null;
}

const LABELS = {
  name: "Organisation name",
  contact_person: "Contact person",
  email: "Email",
  phone: "Phone",
  partnership_type: "Partnership type",
  logo: "Logo",
  notes: "Notes",
};

export function PartnerFormModal({ isOpen, onClose, mode, initialData }: PartnerFormModalProps) {
  const editing = mode === "edit" && initialData ? initialData : null;
  const form = useStaffForm({
    schema: partnerDataSchema,
    successMessage: editing ? "Changes saved" : "Partner added",
    onSuccess: onClose,
    onSubmit: (_values, formData) =>
      editing
        ? updatePartner({ id: editing.id, data: Object.fromEntries(formData) })
        : createPartner(Object.fromEntries(formData)),
  });
  const id = form.fieldId;

  return (
    <StaffFormDialog
      open={isOpen}
      onClose={onClose}
      title={editing ? `Edit ${editing.name}` : "Add partner"}
      submitLabel={editing ? "Save changes" : "Add partner"}
      form={form}
      labels={LABELS}
    >
      <FormField label={LABELS.name} htmlFor={id("name")} error={form.errors.name} required>
        <FormInput inputSize="md" name="name" required defaultValue={initialData?.name ?? ""} />
      </FormField>

      <FormField
        label={LABELS.contact_person}
        htmlFor={id("contact_person")}
        error={form.errors.contact_person}
      >
        <FormInput
          inputSize="md"
          name="contact_person"
          defaultValue={initialData?.contact_person ?? ""}
        />
      </FormField>

      <div className="grid gap-5 md:grid-cols-2">
        <FormField label={LABELS.email} htmlFor={id("email")} error={form.errors.email}>
          <FormInput
            inputSize="md"
            name="email"
            type="email"
            autoComplete="off"
            defaultValue={initialData?.email ?? ""}
          />
        </FormField>
        <FormField label={LABELS.phone} htmlFor={id("phone")} error={form.errors.phone}>
          <FormInput
            inputSize="md"
            name="phone"
            type="tel"
            placeholder="012 345 678"
            defaultValue={initialData?.phone ?? ""}
          />
        </FormField>
      </div>

      <FormField
        label={LABELS.partnership_type}
        htmlFor={id("partnership_type")}
        description="For example: sponsor, NGO partner, university"
        error={form.errors.partnership_type}
      >
        <FormInput
          inputSize="md"
          name="partnership_type"
          defaultValue={initialData?.partnership_type ?? ""}
        />
      </FormField>

      <FormField
        label={LABELS.logo}
        htmlFor={id("logo")}
        description="The whole logo is kept, with its transparent background."
        error={form.errors.logo}
      >
        <ImageUploadField name="logo" kind="partner" currentUrl={initialData?.logo_url} />
      </FormField>

      <FormField label={LABELS.notes} htmlFor={id("notes")} error={form.errors.notes}>
        <FormTextarea
          inputSize="md"
          name="notes"
          rows={3}
          defaultValue={initialData?.notes ?? ""}
        />
      </FormField>
    </StaffFormDialog>
  );
}
