"use client";

import { createEvent, updateEvent } from "@/server/actions/event.actions";
import { eventDataSchema } from "@/server/validators/event.schema";
import { FormField } from "@/shared/components/admin/forms/FormField";
import { StaffFormDialog } from "@/shared/components/admin/forms/StaffFormDialog";
import { useStaffForm } from "@/shared/components/admin/forms/useStaffForm";
import { ImageUploadField } from "@/shared/components/admin/forms/MediaFields";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormSelect } from "@/shared/components/ui/FormSelect";
import { FormTextarea } from "@/shared/components/ui/FormTextarea";

interface Event {
  id: string;
  name: string;
  description: string | null;
  venue: string | null;
  capacity: number | null;
  status: string;
  image_url?: string | null;
  image_alt?: string | null;
}

interface EventFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  initialData?: Event | null;
}

const LABELS = {
  name: "Event name",
  description: "Description",
  venue: "Venue",
  status: "Status",
  capacity: "Places",
  image: "Image",
  image_alt: "Describe the image",
};

export function EventFormModal({ isOpen, onClose, mode, initialData }: EventFormModalProps) {
  const editing = mode === "edit" && initialData ? initialData : null;
  const form = useStaffForm({
    schema: eventDataSchema,
    successMessage: editing ? "Changes saved" : "Event added",
    onSuccess: onClose,
    onSubmit: (values) =>
      editing
        ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
          updateEvent({ id: editing.id, data: values as any })
        : createEvent(values),
  });
  const id = form.fieldId;

  return (
    <StaffFormDialog
      open={isOpen}
      onClose={onClose}
      title={editing ? `Edit ${editing.name}` : "Add event"}
      submitLabel={editing ? "Save changes" : "Add event"}
      form={form}
      labels={LABELS}
    >
      <FormField label={LABELS.name} htmlFor={id("name")} error={form.errors.name} required>
        <FormInput inputSize="md" name="name" required defaultValue={initialData?.name ?? ""} />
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

      <FormField label={LABELS.venue} htmlFor={id("venue")} error={form.errors.venue}>
        <FormInput inputSize="md" name="venue" defaultValue={initialData?.venue ?? ""} />
      </FormField>

      <div className="grid gap-5 md:grid-cols-2">
        <FormField label={LABELS.status} htmlFor={id("status")} error={form.errors.status}>
          <FormSelect inputSize="md" name="status" defaultValue={initialData?.status ?? "Upcoming"}>
            <option value="Upcoming">Upcoming</option>
            <option value="Ongoing">Ongoing</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </FormSelect>
        </FormField>
        <FormField
          label={LABELS.capacity}
          htmlFor={id("capacity")}
          description="Leave empty for no limit."
          error={form.errors.capacity}
        >
          <FormInput
            inputSize="md"
            name="capacity"
            type="number"
            min={1}
            inputMode="numeric"
            defaultValue={initialData?.capacity ?? ""}
          />
        </FormField>
      </div>

      <FormField
        label={LABELS.image}
        htmlFor={id("image")}
        description="Shown on the events page."
        error={form.errors.image}
      >
        <ImageUploadField name="image" kind="event" currentUrl={initialData?.image_url} />
      </FormField>
      <FormField
        label={LABELS.image_alt}
        htmlFor={id("image_alt")}
        description="For people who can't see the image. Leave empty if it adds nothing."
        error={form.errors.image_alt}
      >
        <FormInput
          inputSize="md"
          name="image_alt"
          maxLength={200}
          defaultValue={initialData?.image_alt ?? ""}
        />
      </FormField>
    </StaffFormDialog>
  );
}
