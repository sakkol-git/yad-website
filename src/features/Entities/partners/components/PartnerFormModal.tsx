"use client";

import { createPartner, updatePartner } from "@/server/actions/partner.actions";
import { partnerDataSchema } from "@/server/validators/partner.schema";
import { FormField } from "@/shared/components/ui/FormField";
import { StaffFormDialog } from "@/shared/components/admin/forms/StaffFormDialog";
import { useStaffForm } from "@/shared/components/admin/forms/useStaffForm";
import { ImageUploadField } from "@/shared/components/admin/forms/MediaFields";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormSelect } from "@/shared/components/ui/FormSelect";
import { FormTextarea } from "@/shared/components/ui/FormTextarea";
import { PARTNERSHIP_TYPES } from "@/shared/constants/partners";

interface Partner {
  id: string;
  name: string;
  contact_person: string | null;
  email: string | null;
  phone: string | null;
  partnership_type: string | null;
  website_url: string | null;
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
  website_url: "Website",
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
  // A type typed before the dropdown existed stays selectable, so saving doesn't erase it.
  const currentType = initialData?.partnership_type?.trim() ?? "";
  const typeOptions =
    currentType && !PARTNERSHIP_TYPES.includes(currentType)
      ? [...PARTNERSHIP_TYPES, currentType]
      : PARTNERSHIP_TYPES;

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
        error={form.errors.partnership_type}
      >
        <FormSelect inputSize="md" name="partnership_type" defaultValue={currentType}>
          <option value="">Select a type</option>
          {typeOptions.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </FormSelect>
      </FormField>

      <FormField
        label={LABELS.website_url}
        htmlFor={id("website_url")}
        description="The partner's card on the website opens this address."
        error={form.errors.website_url}
      >
        <FormInput
          inputSize="md"
          name="website_url"
          inputMode="url"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="https://example.org"
          defaultValue={initialData?.website_url ?? ""}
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
