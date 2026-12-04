"use client";

import { updateMediaAction } from "@/server/actions/media-library.actions";
import type { MediaItem } from "@/server/services/media-library.service";
import { mediaDetailsSchema } from "@/server/validators/media-library.schema";
import { StaffFormDialog } from "@/shared/components/admin/forms/StaffFormDialog";
import { useStaffForm } from "@/shared/components/admin/forms/useStaffForm";
import { MediaTypeSelect } from "@/shared/components/admin/media/MediaTypeSelect";
import { FormField } from "@/shared/components/ui/FormField";
import { FormInput } from "@/shared/components/ui/FormInput";
import { MEDIA_NAME_MAX, type MediaCategory } from "@/shared/constants/media";

/** Rename an image or change its type. Its file and link stay the same. */
export function MediaEditDialog({
  item,
  onClose,
  allowed,
}: {
  item: MediaItem | null;
  onClose: () => void;
  allowed: MediaCategory[];
}) {
  const form = useStaffForm({
    schema: mediaDetailsSchema,
    successMessage: "Changes saved",
    onSubmit: async (values) =>
      updateMediaAction({
        id: item!.id,
        name: String(values.name ?? ""),
        category: values.category as MediaCategory,
      }),
    onSuccess: onClose,
  });

  return (
    <StaffFormDialog
      open={!!item}
      onClose={onClose}
      title="Edit image details"
      description="Renaming or changing the type doesn't change the image or its link."
      submitLabel="Save changes"
      form={form}
      labels={{ name: "Name", category: "Type" }}
    >
      <FormField label="Name" htmlFor={form.fieldId("name")} error={form.errors.name}>
        <FormInput
          name="name"
          inputSize="md"
          maxLength={MEDIA_NAME_MAX}
          defaultValue={item?.name ?? ""}
        />
      </FormField>
      <FormField label="Type" htmlFor={form.fieldId("category")} error={form.errors.category}>
        <MediaTypeSelect name="category" allowed={allowed} defaultValue={item?.category ?? ""} />
      </FormField>
    </StaffFormDialog>
  );
}
