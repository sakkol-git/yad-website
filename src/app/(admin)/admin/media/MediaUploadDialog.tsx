"use client";

import { useEffect, useRef, useState, type DragEvent } from "react";
import { uploadMediaAction } from "@/server/actions/media-library.actions";
import { mediaDetailsSchema } from "@/server/validators/media-library.schema";
import { StaffFormDialog } from "@/shared/components/admin/forms/StaffFormDialog";
import { useStaffForm } from "@/shared/components/admin/forms/useStaffForm";
import { MediaTypeSelect } from "@/shared/components/admin/media/MediaTypeSelect";
import { errorText, uploadFile } from "@/shared/components/admin/media/upload";
import { Button } from "@/shared/components/ui/Button";
import { FormField } from "@/shared/components/ui/FormField";
import { FormInput } from "@/shared/components/ui/FormInput";
import {
  categoryInfo,
  checkFileForKind,
  IMAGE_TYPES,
  isMediaCategory,
  MEDIA_KINDS,
  MEDIA_NAME_MAX,
  nameFromFileName,
  type MediaCategory,
} from "@/shared/constants/media";
import { formatFileSize } from "@/shared/lib/format";

const MAX_MB = Math.round(MEDIA_KINDS.library.maxBytes / 1024 / 1024);

/** A local preview link for the chosen file, released when no longer shown. */
function usePreview(file: File | null) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!file) {
      setUrl(null);
      return;
    }
    const next = URL.createObjectURL(file);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [file]);
  return url;
}

/** Upload one image with a required name and type. */
export function MediaUploadDialog({
  open,
  onClose,
  allowed,
}: {
  open: boolean;
  onClose: () => void;
  /** The types this person may upload. */
  allowed: MediaCategory[];
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [nameTouched, setNameTouched] = useState(false);
  const preview = usePreview(file);

  const reset = () => {
    setFile(null);
    setFileError(null);
    setName("");
    setNameTouched(false);
  };

  const form = useStaffForm({
    schema: mediaDetailsSchema,
    successMessage: "Image uploaded",
    onSubmit: async (values) => {
      if (!file) {
        setFileError("Choose an image to upload.");
        return { success: false, error: "Choose an image to upload." };
      }
      const category = values.category;
      if (!isMediaCategory(category)) return { success: false, error: "Choose an image type." };
      let path: string;
      try {
        path = await uploadFile(categoryInfo(category).kind, file);
      } catch (problem) {
        setFileError(errorText(problem));
        return { success: false, error: errorText(problem) };
      }
      return uploadMediaAction({ path, name: String(values.name ?? ""), category });
    },
    onSuccess: () => {
      reset();
      onClose();
    },
  });

  const choose = (files: File[]) => {
    const next = files[0];
    if (!next) return;
    // All image types share the same file rules; the type only changes processing.
    const problem = checkFileForKind("library", next);
    setFileError(problem);
    if (problem) return;
    setFile(next);
    if (!nameTouched || !name.trim()) setName(nameFromFileName(next.name));
  };

  const onDrop = (event: DragEvent) => {
    if (form.pending) return;
    event.preventDefault();
    choose(Array.from(event.dataTransfer.files));
  };

  return (
    <StaffFormDialog
      open={open}
      onClose={() => {
        reset();
        onClose();
      }}
      title="Upload image"
      description={`JPEG, PNG, WebP or AVIF, under ${MAX_MB} MB. Images are resized, saved as WebP and stripped of camera and location data.`}
      submitLabel="Upload image"
      pendingLabel="Uploading…"
      form={form}
      labels={{ name: "Name", category: "Type" }}
    >
      <div
        className="flex flex-wrap items-center gap-4 rounded-control border border-dashed border-outline-variant p-3"
        onDragOver={(event) => !form.pending && event.preventDefault()}
        onDrop={onDrop}
      >
        {/* eslint-disable-next-line no-restricted-syntax -- hidden native picker opened by the button */}
        <input
          ref={inputRef}
          type="file"
          accept={IMAGE_TYPES.join(",")}
          className="hidden"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(event) => {
            const files = Array.from(event.target.files ?? []);
            event.target.value = "";
            choose(files);
          }}
        />
        <div className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-control bg-surface-container-low">
          {preview ? (
            <img src={preview} alt="" className="size-full object-cover" />
          ) : (
            <span aria-hidden="true" className="material-symbols-outlined text-on-surface-variant">
              image
            </span>
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <Button
            type="button"
            size="compact"
            variant="neutral"
            className="self-start"
            disabled={form.pending}
            aria-describedby="media-upload-file-status"
            aria-invalid={fileError ? true : undefined}
            onClick={() => inputRef.current?.click()}
          >
            {file ? "Choose another image" : "Choose image"}
          </Button>
          <p
            id="media-upload-file-status"
            role="status"
            className="text-xs text-on-surface-variant"
          >
            {file ? `${file.name} (${formatFileSize(file.size)})` : "Or drop an image here."}
          </p>
          {fileError && (
            <p role="alert" className="text-xs font-medium text-error">
              {fileError}
            </p>
          )}
        </div>
      </div>

      <FormField label="Name" htmlFor={form.fieldId("name")} error={form.errors.name}>
        <FormInput
          name="name"
          inputSize="md"
          maxLength={MEDIA_NAME_MAX}
          placeholder="Porridge day at Ponlok Tompeang, March 2026"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setNameTouched(true);
          }}
        />
      </FormField>

      <FormField
        label="Type"
        htmlFor={form.fieldId("category")}
        description="The program, center or kind of record the image belongs to."
        error={form.errors.category}
      >
        <MediaTypeSelect
          name="category"
          allowed={allowed}
          emptyLabel="Choose a type"
          defaultValue=""
        />
      </FormField>
    </StaffFormDialog>
  );
}
