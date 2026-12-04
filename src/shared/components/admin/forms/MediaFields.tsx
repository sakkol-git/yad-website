"use client";

import { useEffect, useId, useRef, useState, type DragEvent } from "react";
import { Button } from "@/shared/components/ui/Button";
import { FormInput } from "@/shared/components/ui/FormInput";
import {
  MediaPickerDialog,
  type PickedImage,
} from "@/shared/components/admin/media/MediaPickerDialog";
import { UPLOAD_FAILED, uploadFile } from "@/shared/components/admin/media/upload";
import {
  categoryForKind,
  checkFileForKind,
  MEDIA_KINDS,
  type ImageKind,
  type MediaKind,
} from "@/shared/constants/media";
import { formatFileSize } from "@/shared/lib/format";
import { cn } from "@/shared/lib/utils";

function acceptFor(kind: MediaKind) {
  return MEDIA_KINDS[kind].types.join(",");
}

/** A local preview link for a chosen file, released when no longer shown. */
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

function dropProps(onFiles: (files: File[]) => void, disabled: boolean) {
  return {
    onDragOver: (event: DragEvent) => {
      if (!disabled) event.preventDefault();
    },
    onDrop: (event: DragEvent) => {
      if (disabled) return;
      event.preventDefault();
      onFiles(Array.from(event.dataTransfer.files));
    },
  };
}

interface SingleFieldProps {
  /** Hidden field name read by the save action. */
  name: string;
  kind: ImageKind;
  /** The image already saved, if any. */
  currentUrl?: string | null;
  /** Set by FormField: the id, description and error state go on the main button. */
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
}

/**
 * One image: upload or drop a file, or choose one from the media library; see it, replace or
 * remove it. A file is uploaded as soon as it is chosen; the form saves only a reference to it.
 */
export function ImageUploadField({ name, kind, currentUrl, ...aria }: SingleFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [picked, setPicked] = useState<PickedImage | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  // "", "remove", "uploading", "upload:<path>" or "asset:<id>"
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const preview = usePreview(file);
  const busy = value === "uploading";
  const shown = preview ?? picked?.url ?? (value === "remove" ? null : (currentUrl ?? null));

  const choose = async (files: File[]) => {
    const next = files[0];
    if (!next) return;
    setError(null);
    setPicked(null);
    setFile(next);
    setValue("uploading");
    try {
      setValue(`upload:${await uploadFile(kind, next)}`);
    } catch (problem) {
      setFile(null);
      setValue("");
      setError(problem instanceof Error ? problem.message : UPLOAD_FAILED);
    }
  };

  const pick = (image: PickedImage) => {
    setError(null);
    setFile(null);
    setPicked(image);
    setValue(`asset:${image.id}`);
  };

  const remove = () => {
    setFile(null);
    setPicked(null);
    setError(null);
    setValue(currentUrl ? "remove" : "");
  };

  return (
    <div
      className="flex flex-wrap items-center gap-4 rounded-control border border-dashed border-outline-variant p-3"
      {...dropProps(choose, busy)}
    >
      {/* eslint-disable-next-line no-restricted-syntax -- invisible form value, not a field */}
      <input type="hidden" name={name} value={value} />
      {/* eslint-disable-next-line no-restricted-syntax -- hidden native picker opened by the button */}
      <input
        ref={inputRef}
        type="file"
        accept={acceptFor(kind)}
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          event.target.value = "";
          void choose(files);
        }}
      />
      <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-control bg-surface-container-low">
        {shown ? (
          <img
            src={shown}
            alt=""
            className={cn(
              "size-full",
              MEDIA_KINDS[kind].preset === "logo" ? "object-contain p-1" : "object-cover",
            )}
          />
        ) : (
          <span aria-hidden="true" className="material-symbols-outlined text-on-surface-variant">
            image
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="compact"
            variant="neutral"
            id={aria.id}
            aria-describedby={aria["aria-describedby"]}
            aria-invalid={aria["aria-invalid"]}
            disabled={busy}
            onClick={() => inputRef.current?.click()}
          >
            {shown ? "Upload new image" : "Upload image"}
          </Button>
          <Button
            type="button"
            size="compact"
            variant="neutral"
            disabled={busy}
            onClick={() => setPickerOpen(true)}
          >
            Choose from library
          </Button>
          {shown && (
            <Button type="button" size="compact" variant="ghost" disabled={busy} onClick={remove}>
              Remove
            </Button>
          )}
        </div>
        <p role="status" className="text-xs text-on-surface-variant">
          {busy
            ? "Uploading…"
            : value === "remove"
              ? "The image will be removed from this record when you save. It stays in the media library."
              : picked
                ? `“${picked.name}” from the media library is ready to save.`
                : file
                  ? `${file.name} (${formatFileSize(file.size)}) is ready to save. It will be added to the media library.`
                  : "Or drop an image here."}
        </p>
        {error && (
          <p role="alert" className="text-xs font-medium text-error">
            {error}
          </p>
        )}
      </div>
      <MediaPickerDialog
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={pick}
        defaultCategory={categoryForKind(kind)}
        contain={MEDIA_KINDS[kind].preset === "logo"}
      />
    </div>
  );
}

interface DocumentFieldProps extends Omit<SingleFieldProps, "currentUrl" | "kind"> {
  kind: "report";
}

/** One required document (PDF): uploaded when chosen; the form saves only a reference. */
export function DocumentUploadField({ name, kind, ...aria }: DocumentFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const busy = value === "uploading";

  const choose = async (files: File[]) => {
    const next = files[0];
    if (!next) return;
    setError(null);
    setFile(next);
    setValue("uploading");
    try {
      setValue(`upload:${await uploadFile(kind, next)}`);
    } catch (problem) {
      setFile(null);
      setValue("");
      setError(problem instanceof Error ? problem.message : UPLOAD_FAILED);
    }
  };

  return (
    <div
      className="space-y-2 rounded-control border border-dashed border-outline-variant p-3"
      {...dropProps(choose, busy)}
    >
      {/* eslint-disable-next-line no-restricted-syntax -- invisible form value, not a field */}
      <input type="hidden" name={name} value={value} />
      {/* eslint-disable-next-line no-restricted-syntax -- hidden native picker opened by the button */}
      <input
        ref={inputRef}
        type="file"
        accept={acceptFor(kind)}
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          event.target.value = "";
          void choose(files);
        }}
      />
      <Button
        type="button"
        size="compact"
        variant="neutral"
        id={aria.id}
        aria-describedby={aria["aria-describedby"]}
        aria-invalid={aria["aria-invalid"]}
        disabled={busy}
        onClick={() => inputRef.current?.click()}
      >
        {file ? "Choose another file" : "Choose file"}
      </Button>
      <p role="status" className="text-xs text-on-surface-variant">
        {busy
          ? `Uploading ${file?.name ?? ""}…`
          : file
            ? `${file.name} (${formatFileSize(file.size)}) is ready to save.`
            : "Or drop the file here."}
      </p>
      {error && (
        <p role="alert" className="text-xs font-medium text-error">
          {error}
        </p>
      )}
    </div>
  );
}

interface PhotoEntry {
  key: string;
  /** Saved photo link, a library image's link, or a local preview of a new one. */
  url?: string;
  file?: File;
  upload?: string;
  /** Media library image id, for photos chosen from the library. */
  asset?: string;
  uploading?: boolean;
  alt: string;
}

interface PhotoListFieldProps {
  name: string;
  kind: ImageKind;
  max: number;
  label: string;
  /** Saved photos in order; the first is the main photo. */
  initial?: { url: string; alt: string }[];
  error?: string;
  /** Id for the add button, so the error summary can move focus to it. */
  id: string;
  /** Text after the label, e.g. "The first photo is shown on the member card." */
  description?: string;
}

function PhotoThumb({ entry }: { entry: PhotoEntry }) {
  const preview = usePreview(entry.file ?? null);
  const src = preview ?? entry.url;
  return (
    <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-control bg-surface-container-low">
      {src ? <img src={src} alt="" className="size-full object-cover" /> : null}
    </div>
  );
}

/**
 * An ordered set of photos: upload several at once or choose from the media library, describe,
 * reorder and remove them.
 */
export function PhotoListField({
  name,
  kind,
  max,
  label,
  initial = [],
  error,
  id,
  description,
}: PhotoListFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const baseId = useId();
  const [entries, setEntries] = useState<PhotoEntry[]>(() =>
    initial.map((photo, index) => ({ key: `saved-${index}`, url: photo.url, alt: photo.alt })),
  );
  const [problem, setProblem] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [pickerOpen, setPickerOpen] = useState(false);
  const remaining = max - entries.length;

  const update = (key: string, change: Partial<PhotoEntry>) =>
    setEntries((list) => list.map((e) => (e.key === key ? { ...e, ...change } : e)));

  const add = (files: File[]) => {
    setProblem(null);
    const accepted = files.slice(0, Math.max(0, remaining));
    if (files.length > accepted.length) setProblem(`You can add up to ${max} photos.`);
    for (const file of accepted) {
      const rejected = checkFileForKind(kind, file);
      if (rejected) {
        setProblem(`${file.name}: ${rejected}`);
        continue;
      }
      const key = `new-${crypto.randomUUID()}`;
      setEntries((list) => [...list, { key, file, uploading: true, alt: "" }]);
      uploadFile(kind, file)
        .then((path) => update(key, { upload: path, uploading: false }))
        .catch((failure) => {
          setEntries((list) => list.filter((e) => e.key !== key));
          setProblem(`${file.name}: ${failure instanceof Error ? failure.message : UPLOAD_FAILED}`);
        });
    }
  };

  const pick = (image: PickedImage) => {
    setProblem(null);
    if (entries.length >= max) {
      setProblem(`You can add up to ${max} photos.`);
      return;
    }
    if (entries.some((e) => e.url === image.url)) {
      setProblem(`“${image.name}” is already in this list.`);
      return;
    }
    setEntries((list) => [
      ...list,
      { key: `asset-${crypto.randomUUID()}`, url: image.url, asset: image.id, alt: "" },
    ]);
    setAnnouncement(`“${image.name}” added from the media library.`);
  };

  const move = (index: number, by: -1 | 1) => {
    setEntries((list) => {
      const next = [...list];
      const [item] = next.splice(index, 1);
      next.splice(index + by, 0, item);
      return next;
    });
    setAnnouncement(`Photo moved to position ${index + by + 1} of ${entries.length}.`);
  };

  const value = JSON.stringify(
    entries.map((e) =>
      e.uploading
        ? { uploading: true }
        : e.upload
          ? { upload: e.upload, alt: e.alt }
          : e.asset
            ? { asset: e.asset, alt: e.alt }
            : { url: e.url, alt: e.alt },
    ),
  );
  const errorId = `${baseId}-error`;
  const hintId = `${baseId}-hint`;

  return (
    <fieldset className="space-y-3" {...dropProps(add, remaining <= 0)}>
      <legend className="text-sm font-semibold text-on-surface">{label}</legend>
      <p id={hintId} className="text-xs text-on-surface-variant">
        {description ? `${description} ` : ""}Up to {max} photos, JPEG, PNG, WebP or AVIF, each
        under {Math.round(MEDIA_KINDS[kind].maxBytes / 1024 / 1024)} MB.
      </p>
      {/* eslint-disable-next-line no-restricted-syntax -- invisible form value, not a field */}
      <input type="hidden" name={name} value={value} />
      {/* eslint-disable-next-line no-restricted-syntax -- hidden native picker opened by the button */}
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={acceptFor(kind)}
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          event.target.value = "";
          add(files);
        }}
      />

      {entries.length > 0 && (
        <ol className="space-y-3">
          {entries.map((entry, index) => (
            <li
              key={entry.key}
              className="flex flex-wrap items-start gap-3 rounded-control border border-outline-variant/60 p-3"
            >
              <PhotoThumb entry={entry} />
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <p className="text-xs font-semibold text-on-surface">
                  {index === 0 ? "Main photo" : `Photo ${index + 1}`}
                  {entry.uploading && <span className="font-normal"> · Uploading…</span>}
                </p>
                <label
                  className="text-xs text-on-surface-variant"
                  htmlFor={`${baseId}-${entry.key}`}
                >
                  Describe the photo for people who can't see it
                </label>
                <FormInput
                  id={`${baseId}-${entry.key}`}
                  inputSize="md"
                  maxLength={200}
                  value={entry.alt}
                  onChange={(event) => update(entry.key, { alt: event.target.value })}
                />
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="compact"
                    variant="ghost"
                    disabled={index === 0}
                    onClick={() => move(index, -1)}
                  >
                    {index === 1 ? "Make main photo" : "Move up"}
                  </Button>
                  <Button
                    type="button"
                    size="compact"
                    variant="ghost"
                    disabled={index === entries.length - 1}
                    onClick={() => move(index, 1)}
                  >
                    Move down
                  </Button>
                  <Button
                    type="button"
                    size="compact"
                    variant="ghost"
                    onClick={() => {
                      setEntries((list) => list.filter((e) => e.key !== entry.key));
                      setAnnouncement(
                        "Photo removed from this record. It stays in the media library.",
                      );
                    }}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="compact"
          variant="neutral"
          id={id}
          aria-describedby={[hintId, error ? errorId : null].filter(Boolean).join(" ")}
          aria-invalid={error ? true : undefined}
          disabled={remaining <= 0}
          onClick={() => inputRef.current?.click()}
        >
          {remaining <= 0
            ? `${max} photos added`
            : entries.length
              ? "Upload more photos"
              : "Upload photos"}
        </Button>
        <Button
          type="button"
          size="compact"
          variant="neutral"
          disabled={remaining <= 0}
          onClick={() => setPickerOpen(true)}
        >
          Choose from library
        </Button>
      </div>
      <MediaPickerDialog
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={pick}
        defaultCategory={categoryForKind(kind)}
      />
      <p role="status" className="sr-only">
        {announcement}
      </p>
      {(problem || error) && (
        <p id={errorId} role="alert" className="text-xs font-medium text-error">
          {problem ?? error}
        </p>
      )}
    </fieldset>
  );
}
