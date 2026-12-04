"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { deleteMediaAction } from "@/server/actions/media-library.actions";
import type { MediaItem, UsageArea } from "@/server/services/media-library.service";
import { DataTable, type ColumnDef } from "@/shared/components/ui/DataTable";
import { Button } from "@/shared/components/ui/Button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/Dialog";
import { FilterBar } from "@/shared/components/admin/data/FilterBar";
import { RowActions } from "@/shared/components/admin/ui/RowActions";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { ConfirmationDialog } from "@/shared/components/admin/feedback/ConfirmationDialog";
import { useCreateParam } from "@/shared/hooks/useUrlParams";
import {
  canManageCategory,
  categoryLabel,
  isMediaCategory,
  MEDIA_CATEGORIES,
  type MediaCategory,
} from "@/shared/constants/media";
import { formatDate, formatFileSize, pluralize } from "@/shared/lib/format";
import { MediaUploadDialog } from "./MediaUploadDialog";
import { MediaEditDialog } from "./MediaEditDialog";
import { MediaReplaceDialog } from "./MediaReplaceDialog";

const AREAS: Record<UsageArea, { label: string; href: string }> = {
  member: { label: "Member", href: "/admin/members" },
  room: { label: "Room", href: "/admin/homestays" },
  donor: { label: "Donor", href: "/admin/donors" },
  partner: { label: "Partner", href: "/admin/partners" },
  event: { label: "Event", href: "/admin/events" },
  program: { label: "Program record", href: "/admin/programs" },
};

function usageText(use: MediaItem["uses"][number]) {
  return use.recordName
    ? `${AREAS[use.area].label}: ${use.recordName}`
    : `${AREAS[use.area].label} record`;
}

async function copyLink(item: MediaItem) {
  try {
    await navigator.clipboard.writeText(item.url);
    toast.success("Link copied");
  } catch {
    toast.error("Couldn't copy the link. Open the image and copy it from the address bar.");
  }
}

function Thumb({ item, size = "size-14" }: { item: MediaItem; size?: string }) {
  const logo = item.category === "partner";
  return (
    <div
      className={`flex ${size} shrink-0 items-center justify-center overflow-hidden rounded-control bg-surface-container-low`}
    >
      <img
        src={item.url}
        alt=""
        loading="lazy"
        className={logo ? "size-full object-contain p-1" : "size-full object-cover"}
      />
    </div>
  );
}

interface MediaLibraryProps {
  items: MediaItem[];
  count: number;
  page: number;
  pageSize: number;
  isFiltered: boolean;
  role: string;
}

export function MediaLibrary({
  items,
  count,
  page,
  pageSize,
  isFiltered,
  role,
}: MediaLibraryProps) {
  const router = useRouter();
  const create = useCreateParam();
  const [viewing, setViewing] = useState<MediaItem | null>(null);
  const [editing, setEditing] = useState<MediaItem | null>(null);
  const [replacing, setReplacing] = useState<MediaItem | null>(null);
  const [deleting, setDeleting] = useState<MediaItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const isAdmin = role === "admin";
  const allowed = MEDIA_CATEGORIES.map((c) => c.value).filter((c) => canManageCategory(role, c));
  const canManage = (item: MediaItem) =>
    isMediaCategory(item.category) && canManageCategory(role, item.category);
  // Staff only see the types they may see; offer those as filters.
  const visible: MediaCategory[] = isAdmin ? MEDIA_CATEGORIES.map((c) => c.value) : allowed;

  async function handleDelete() {
    if (!deleting) return;
    setIsDeleting(true);
    try {
      const result = await deleteMediaAction({ id: deleting.id });
      if (!result.success) {
        toast.error(result.error || "Couldn't delete this image. Refresh the page and try again.");
        return;
      }
      toast.success("Image deleted");
      setDeleting(null);
      setViewing(null);
      router.refresh();
    } catch {
      toast.error("Couldn't delete this image. Check your connection and try again.");
    } finally {
      setIsDeleting(false);
    }
  }

  const columns: ColumnDef<MediaItem>[] = [
    {
      id: "image",
      header: "Image",
      cell: (item) => (
        <div className="flex min-w-0 items-center gap-3">
          <Thumb item={item} />
          <div className="min-w-0">
            <p className="max-w-[16rem] truncate font-semibold text-on-surface">{item.name}</p>
            <p className="text-xs text-on-surface-variant tabular-nums">
              {item.width && item.height ? `${item.width} × ${item.height}` : "Size not recorded"}
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "type",
      header: "Type",
      cell: (item) => <span className="text-sm">{categoryLabel(item.category)}</span>,
    },
    {
      id: "size",
      header: "File size",
      align: "right",
      cell: (item) => (
        <span className="tabular-nums">
          {item.bytes != null ? formatFileSize(item.bytes) : "—"}
        </span>
      ),
    },
    {
      id: "uploaded",
      header: "Uploaded",
      cell: (item) => <span className="tabular-nums">{formatDate(item.createdAt)}</span>,
    },
    {
      id: "usage",
      header: "Used by",
      cell: (item) =>
        item.uses.length === 0 ? (
          <span className="text-on-surface-variant">Not used</span>
        ) : (
          <span className="block max-w-[14rem]">
            <span className="block truncate">{usageText(item.uses[0])}</span>
            {item.uses.length > 1 && (
              <span className="block text-xs text-on-surface-variant">
                and {pluralize(item.uses.length - 1, "more record")}
              </span>
            )}
          </span>
        ),
    },
    {
      id: "actions",
      header: <span className="sr-only">Actions</span>,
      align: "right",
      enableHiding: false,
      cell: (item) => (
        <RowActions
          name={item.name}
          primary={{
            label: "View",
            onClick: () => setViewing(item),
            ariaLabel: `View ${item.name}`,
          }}
          items={[
            { label: "Copy link", onSelect: () => void copyLink(item) },
            ...(canManage(item)
              ? [
                  { label: "Edit details", onSelect: () => setEditing(item) },
                  {
                    label: "Replace image",
                    onSelect: () => setReplacing(item),
                  },
                ]
              : []),
            ...(isAdmin
              ? [
                  {
                    label: item.uses.length ? "Delete (in use)" : "Delete image",
                    tone: "danger" as const,
                    disabled: item.uses.length > 0,
                    onSelect: () => setDeleting(item),
                  },
                ]
              : []),
          ]}
        />
      ),
    },
  ];

  return (
    <>
      <DataTable
        label="Media library"
        noun="images"
        columns={columns}
        data={items}
        keyExtractor={(item) => item.id}
        count={count}
        page={page}
        pageSize={pageSize}
        isFiltered={isFiltered}
        onRowClick={setViewing}
        toolbar={
          <FilterBar
            bare
            searchLabel="Search images"
            searchPlaceholder="Search by name"
            filters={[
              {
                param: "type",
                label: "Image type",
                allLabel: "All types",
                options: MEDIA_CATEGORIES.filter((c) => visible.includes(c.value)).map((c) => ({
                  value: c.value,
                  label: c.label,
                })),
              },
              {
                param: "usage",
                label: "Usage",
                allLabel: "Used and unused",
                options: [
                  { value: "used", label: "Used" },
                  { value: "unused", label: "Not used" },
                ],
              },
            ]}
          />
        }
        empty={{
          title: "No images in the media library yet.",
          action: allowed.length ? <AddRecordButton label="Upload image" /> : undefined,
        }}
        noResults={{ title: "No images match these filters." }}
      />

      <Dialog open={!!viewing} onOpenChange={(open) => !open && setViewing(null)}>
        <DialogContent size="lg">
          {viewing && (
            <>
              <DialogHeader>
                <DialogTitle className="pr-10">{viewing.name}</DialogTitle>
                <DialogDescription>{categoryLabel(viewing.category)}</DialogDescription>
              </DialogHeader>
              <DialogBody className="space-y-5">
                <div className="flex max-h-[50dvh] items-center justify-center overflow-hidden rounded-control bg-surface-container-low">
                  <img
                    src={viewing.url}
                    alt={viewing.name}
                    className="max-h-[50dvh] w-auto max-w-full object-contain"
                  />
                </div>
                <dl className="grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-on-surface-variant">Dimensions</dt>
                    <dd className="tabular-nums">
                      {viewing.width && viewing.height
                        ? `${viewing.width} × ${viewing.height} pixels`
                        : "Not recorded"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-on-surface-variant">File size</dt>
                    <dd className="tabular-nums">
                      {viewing.bytes != null ? formatFileSize(viewing.bytes) : "Not recorded"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-on-surface-variant">Uploaded</dt>
                    <dd className="tabular-nums">{formatDate(viewing.createdAt)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-on-surface-variant">Last changed</dt>
                    <dd className="tabular-nums">{formatDate(viewing.updatedAt)}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-on-surface-variant">Link</dt>
                    <dd className="flex flex-wrap items-center gap-2">
                      <code className="min-w-0 flex-1 break-all rounded-control bg-surface-container-low px-2 py-1 text-xs">
                        {viewing.url}
                      </code>
                      <Button
                        type="button"
                        size="compact"
                        variant="neutral"
                        onClick={() => void copyLink(viewing)}
                      >
                        Copy link
                      </Button>
                    </dd>
                  </div>
                </dl>
                <section aria-labelledby="media-usage-title" className="space-y-2">
                  <h3 id="media-usage-title" className="text-sm font-semibold text-on-surface">
                    Used by
                  </h3>
                  {viewing.uses.length === 0 ? (
                    <p className="text-sm text-on-surface-variant">
                      No record shows this image.
                      {isAdmin ? " You can delete it." : ""}
                    </p>
                  ) : (
                    <ul className="divide-y divide-outline-variant/60 rounded-control border border-outline-variant/60">
                      {viewing.uses.map((use) => (
                        <li
                          key={`${use.area}-${use.recordId}`}
                          className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-sm"
                        >
                          <span>{usageText(use)}</span>
                          {use.recordName && (
                            <Link
                              href={`${AREAS[use.area].href}?search=${encodeURIComponent(use.recordName)}`}
                              className="text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                              Open
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </DialogBody>
              <DialogFooter className="flex-wrap">
                {isAdmin && (
                  <Button
                    type="button"
                    size="md"
                    variant="danger-outline"
                    disabled={viewing.uses.length > 0}
                    title={
                      viewing.uses.length > 0
                        ? "Remove the image from every record before deleting it."
                        : undefined
                    }
                    onClick={() => setDeleting(viewing)}
                  >
                    Delete image
                  </Button>
                )}
                {canManage(viewing) && (
                  <>
                    <Button
                      type="button"
                      size="md"
                      variant="neutral"
                      onClick={() => {
                        setEditing(viewing);
                        setViewing(null);
                      }}
                    >
                      Edit details
                    </Button>
                    <Button
                      type="button"
                      size="md"
                      variant="neutral"
                      onClick={() => {
                        setReplacing(viewing);
                        setViewing(null);
                      }}
                    >
                      Replace image
                    </Button>
                  </>
                )}
                <Button type="button" size="md" variant="primary" onClick={() => setViewing(null)}>
                  Done
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      <MediaUploadDialog open={create.isOpen} onClose={create.close} allowed={allowed} />
      <MediaEditDialog
        key={editing?.id ?? "none"}
        item={editing}
        onClose={() => setEditing(null)}
        allowed={allowed}
      />
      <MediaReplaceDialog item={replacing} onClose={() => setReplacing(null)} />

      <ConfirmationDialog
        isOpen={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title={`Delete “${deleting?.name ?? "this image"}”?`}
        description="The image is removed from the library and its link stops working. This can't be undone."
        confirmText="Delete image"
        pendingText="Deleting…"
        isDestructive
        isLoading={isDeleting}
      />
    </>
  );
}
