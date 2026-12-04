"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { replaceMediaAction } from "@/server/actions/media-library.actions";
import type { MediaItem } from "@/server/services/media-library.service";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/Dialog";
import { Button } from "@/shared/components/ui/Button";
import { errorText, uploadFile } from "@/shared/components/admin/media/upload";
import {
  categoryInfo,
  checkFileForKind,
  IMAGE_TYPES,
  isMediaCategory,
} from "@/shared/constants/media";
import { formatFileSize, pluralize } from "@/shared/lib/format";

/**
 * Replace an image's file everywhere it is used. Records are pointed at the new file in one step;
 * if anything fails, nothing changes.
 */
export function MediaReplaceDialog({
  item,
  onClose,
}: {
  item: MediaItem | null;
  onClose: () => void;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const close = () => {
    if (pending) return;
    setFile(null);
    setError(null);
    onClose();
  };

  const replace = async () => {
    if (!item || !file || !isMediaCategory(item.category)) return;
    setPending(true);
    setError(null);
    try {
      const path = await uploadFile(categoryInfo(item.category).kind, file);
      const result = await replaceMediaAction({ id: item.id, path });
      if (!result.success) {
        setError(result.error || "The image couldn't be replaced. Please try again.");
        return;
      }
      toast.success("Image replaced");
      setFile(null);
      onClose();
      router.refresh();
    } catch (problem) {
      setError(errorText(problem));
    } finally {
      setPending(false);
    }
  };

  const uses = item?.uses.length ?? 0;

  return (
    <Dialog open={!!item} onOpenChange={(next) => !next && close()}>
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>Replace “{item?.name}”</DialogTitle>
          <DialogDescription>
            {uses > 0
              ? `The new image will show everywhere this one is used (${pluralize(uses, "record")}). The old file is then deleted.`
              : "The new image takes this one's place in the library. The old file is then deleted."}
          </DialogDescription>
        </DialogHeader>
        <DialogBody className="space-y-4">
          {/* eslint-disable-next-line no-restricted-syntax -- hidden native picker opened by the button */}
          <input
            ref={inputRef}
            type="file"
            accept={IMAGE_TYPES.join(",")}
            className="hidden"
            tabIndex={-1}
            aria-hidden="true"
            onChange={(event) => {
              const next = event.target.files?.[0];
              event.target.value = "";
              if (!next) return;
              const problem = checkFileForKind("library", next);
              setError(problem);
              if (!problem) setFile(next);
            }}
          />
          <div className="grid grid-cols-2 gap-3">
            <figure className="space-y-1">
              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-control bg-surface-container-low">
                {item && <img src={item.url} alt="" className="size-full object-contain" />}
              </div>
              <figcaption className="text-xs text-on-surface-variant">Current</figcaption>
            </figure>
            <figure className="space-y-1">
              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-control border border-dashed border-outline-variant bg-surface-container-low">
                {preview ? (
                  <img src={preview} alt="" className="size-full object-contain" />
                ) : (
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-on-surface-variant"
                  >
                    image
                  </span>
                )}
              </div>
              <figcaption className="text-xs text-on-surface-variant">New</figcaption>
            </figure>
          </div>
          <Button
            type="button"
            size="compact"
            variant="neutral"
            disabled={pending}
            onClick={() => inputRef.current?.click()}
          >
            {file ? "Choose another image" : "Choose new image"}
          </Button>
          <p role="status" className="text-xs text-on-surface-variant">
            {pending
              ? "Uploading and replacing…"
              : file
                ? `${file.name} (${formatFileSize(file.size)})`
                : "JPEG, PNG, WebP or AVIF, under 15 MB."}
          </p>
          {error && (
            <p role="alert" className="text-sm font-medium text-error">
              {error}
            </p>
          )}
        </DialogBody>
        <DialogFooter>
          <Button type="button" size="md" variant="neutral" onClick={close} disabled={pending}>
            Cancel
          </Button>
          <Button
            type="button"
            size="md"
            variant="primary"
            disabled={!file || pending}
            aria-busy={pending || undefined}
            onClick={() => void replace()}
          >
            {pending ? "Replacing…" : "Replace image"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
