"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { listMediaAction } from "@/server/actions/media-library.actions";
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
import { FormInput } from "@/shared/components/ui/FormInput";
import { EmptyState } from "@/shared/components/admin/data/EmptyState";
import { categoryLabel, type MediaCategory } from "@/shared/constants/media";
import { pluralize } from "@/shared/lib/format";
import { cn } from "@/shared/lib/utils";
import { MediaTypeSelect } from "./MediaTypeSelect";

const PAGE_SIZE = 24;

export type PickedImage = Pick<MediaItem, "id" | "name" | "url" | "category">;

interface MediaPickerDialogProps {
  open: boolean;
  onClose: () => void;
  onSelect: (image: PickedImage) => void;
  /** The type shown first; staff can switch to any type they may see. */
  defaultCategory?: MediaCategory;
  /** Logos are shown whole instead of cropped. */
  contain?: boolean;
}

/** Choose one image from the media library. */
export function MediaPickerDialog({
  open,
  onClose,
  onSelect,
  defaultCategory,
  contain = false,
}: MediaPickerDialogProps) {
  const baseId = useId();
  const [search, setSearch] = useState("");
  const [term, setTerm] = useState("");
  const [category, setCategory] = useState<MediaCategory | "">(defaultCategory ?? "");
  const [items, setItems] = useState<MediaItem[]>([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [selected, setSelected] = useState<MediaItem | null>(null);
  const request = useRef(0);

  // Search waits for a pause in typing.
  useEffect(() => {
    const timer = setTimeout(() => setTerm(search.trim()), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const load = useCallback(
    async (nextPage: number) => {
      const id = ++request.current;
      setState("loading");
      try {
        const result = await listMediaAction({
          search: term || undefined,
          category: category || undefined,
          page: nextPage,
          limit: PAGE_SIZE,
        });
        if (id !== request.current) return;
        if (!result.success || !result.data) {
          setState("error");
          return;
        }
        const data = result.data;
        setItems((list) => (nextPage === 1 ? data.items : [...list, ...data.items]));
        setCount(data.count);
        setPage(nextPage);
        setState("ready");
      } catch {
        if (id === request.current) setState("error");
      }
    },
    [term, category],
  );

  useEffect(() => {
    if (open) void load(1);
  }, [open, load]);

  const close = () => {
    setSelected(null);
    onClose();
  };
  const choose = (item: MediaItem | null) => {
    if (!item) return;
    onSelect({ id: item.id, name: item.name, url: item.url, category: item.category });
    close();
  };
  const filtered = !!term || !!category;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && close()}>
      <DialogContent size="lg">
        <DialogHeader>
          <DialogTitle>Choose from the media library</DialogTitle>
          <DialogDescription>
            The image is used as it is stored. Changes to it in the library show here too.
          </DialogDescription>
        </DialogHeader>
        <DialogBody className="space-y-4">
          <div role="search" className="flex flex-col gap-3 sm:flex-row">
            <div className="min-w-0 flex-1">
              <label htmlFor={`${baseId}-search`} className="sr-only">
                Search images by name
              </label>
              <FormInput
                id={`${baseId}-search`}
                inputSize="md"
                type="search"
                icon="search"
                maxLength={200}
                placeholder="Search by name"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <div className="sm:w-64">
              <label htmlFor={`${baseId}-type`} className="sr-only">
                Image type
              </label>
              <MediaTypeSelect
                id={`${baseId}-type`}
                emptyLabel="All types"
                value={category}
                onChange={(event) => setCategory(event.target.value as MediaCategory | "")}
              />
            </div>
          </div>

          <p role="status" className="text-sm text-on-surface-variant tabular-nums">
            {state === "loading" && items.length === 0
              ? "Loading images…"
              : state === "ready"
                ? pluralize(count, "image")
                : ""}
          </p>

          {state === "error" ? (
            <div
              role="alert"
              className="flex flex-col items-start gap-3 rounded-control border border-error/40 p-4"
            >
              <p className="text-sm text-on-surface">
                The media library couldn&apos;t be loaded. Check your connection and try again.
              </p>
              <Button type="button" size="md" variant="neutral" onClick={() => void load(page)}>
                Try again
              </Button>
            </div>
          ) : state === "loading" && items.length === 0 ? (
            <ul aria-hidden="true" className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {Array.from({ length: 8 }, (_, i) => (
                <li
                  key={i}
                  className="aspect-square rounded-control bg-surface-container-low motion-safe:animate-pulse"
                />
              ))}
            </ul>
          ) : items.length === 0 ? (
            <EmptyState
              title={
                filtered ? "No images match this search." : "No images in the media library yet."
              }
              description={
                filtered
                  ? "Try another name or choose All types."
                  : "Upload an image here in the form, or add images on the Media library page."
              }
              action={
                filtered ? (
                  <Button
                    type="button"
                    size="md"
                    variant="neutral"
                    onClick={() => {
                      setSearch("");
                      setCategory("");
                    }}
                  >
                    Clear filters
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {items.map((item) => {
                const isSelected = selected?.id === item.id;
                return (
                  <li key={item.id}>
                    {/* eslint-disable-next-line no-restricted-syntax -- selectable image tile, not an action button */}
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelected(item)}
                      onDoubleClick={() => choose(item)}
                      className={cn(
                        "flex w-full flex-col overflow-hidden rounded-control border text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        isSelected
                          ? "border-primary ring-2 ring-primary"
                          : "border-outline-variant hover:border-primary/60",
                      )}
                    >
                      <span className="flex aspect-square w-full items-center justify-center bg-surface-container-low">
                        <img
                          src={item.url}
                          alt=""
                          loading="lazy"
                          className={cn(
                            "size-full",
                            contain ? "object-contain p-2" : "object-cover",
                          )}
                        />
                      </span>
                      <span className="block w-full p-2">
                        <span className="block truncate text-sm font-semibold text-on-surface">
                          {item.name}
                        </span>
                        <span className="block truncate text-xs text-on-surface-variant">
                          {categoryLabel(item.category)}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {state !== "error" && items.length > 0 && items.length < count && (
            <Button
              type="button"
              size="md"
              variant="neutral"
              disabled={state === "loading"}
              onClick={() => void load(page + 1)}
            >
              {state === "loading" ? "Loading…" : "Show more images"}
            </Button>
          )}
        </DialogBody>
        <DialogFooter>
          <Button type="button" size="md" variant="neutral" onClick={close}>
            Cancel
          </Button>
          <Button
            type="button"
            size="md"
            variant="primary"
            disabled={!selected}
            onClick={() => choose(selected)}
          >
            Use image
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
