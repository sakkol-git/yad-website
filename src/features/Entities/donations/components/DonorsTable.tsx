"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { DonorFormModal } from "./DonorFormModal";
import { deleteDonor } from "@/server/actions/donor.actions";
import { DataTable, ColumnDef } from "@/shared/components/ui/DataTable";
import { FilterBar } from "@/shared/components/admin/data/FilterBar";
import { StatusBadge } from "@/shared/components/admin/data/StatusBadge";
import { RowActions } from "@/shared/components/admin/ui/RowActions";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { ConfirmationDialog } from "@/shared/components/admin/feedback/ConfirmationDialog";
import { useCreateParam } from "@/shared/hooks/useUrlParams";
import { formatDate, formatMoney } from "@/shared/lib/format";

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

export function DonorsTable({
  donors,
  count,
  page,
  pageSize,
  isFiltered = false,
}: {
  donors: Donor[];
  count?: number | null;
  page?: number;
  pageSize?: number;
  isFiltered?: boolean;
}) {
  const router = useRouter();
  const create = useCreateParam();
  const [editing, setEditing] = useState<Donor | null>(null);
  const [deleting, setDeleting] = useState<Donor | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!deleting) return;
    setIsDeleting(true);
    try {
      const result = await deleteDonor({ id: deleting.id });
      if (!result.success) {
        toast.error(result.error || "Couldn't delete this donor. Refresh the page and try again.");
        return;
      }
      toast.success("Donor deleted");
      setDeleting(null);
      router.refresh();
    } catch {
      toast.error("Couldn't delete this donor. Check your connection and try again.");
    } finally {
      setIsDeleting(false);
    }
  }

  const muted = <span className="text-on-surface-variant">—</span>;

  const columns: ColumnDef<Donor>[] = [
    {
      id: "donor",
      header: "Donor",
      cell: (donor) => (
        <div className="space-y-0.5">
          <p className="font-semibold">{donor.name}</p>
          {donor.email && <p className="text-xs text-on-surface-variant">{donor.email}</p>}
        </div>
      ),
    },
    {
      id: "amount",
      header: "Amount",
      align: "right",
      cell: (donor) => (donor.amount ? formatMoney(donor.amount) : muted),
    },
    { id: "country", header: "Country", cell: (donor) => donor.country || muted },
    {
      id: "date",
      header: "Date",
      cell: (donor) => (donor.donation_date ? formatDate(donor.donation_date) : muted),
    },
    {
      id: "visibility",
      header: "On website",
      cell: (donor) =>
        donor.is_public ? "Shown" : <span className="text-on-surface-variant">Hidden</span>,
    },
    {
      id: "status",
      header: "Status",
      cell: (donor) => <StatusBadge domain="donor" value={donor.status} />,
    },
    {
      id: "actions",
      header: <span className="sr-only">Actions</span>,
      align: "right",
      enableHiding: false,
      cell: (donor) => (
        <RowActions
          name={donor.name}
          primary={{
            label: "Edit",
            onClick: () => setEditing(donor),
            ariaLabel: `Edit ${donor.name}`,
          }}
          items={[{ label: "Delete donor", tone: "danger", onSelect: () => setDeleting(donor) }]}
        />
      ),
    },
  ];

  return (
    <>
      <DataTable
        label="Donors"
        noun="donors"
        columns={columns}
        data={donors}
        keyExtractor={(d) => d.id}
        count={count}
        page={page}
        pageSize={pageSize}
        isFiltered={isFiltered}
        onRowClick={setEditing}
        toolbar={
          <FilterBar bare searchLabel="Search donors" searchPlaceholder="Search by donor name" />
        }
        empty={{ title: "No donors yet.", action: <AddRecordButton label="Add donor" /> }}
        noResults={{ title: "No donors match this search." }}
      />

      <DonorFormModal
        key={editing?.id ?? "new"}
        isOpen={create.isOpen || !!editing}
        mode={editing ? "edit" : "create"}
        initialData={editing}
        onClose={() => (editing ? setEditing(null) : create.close())}
      />

      <ConfirmationDialog
        isOpen={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title={`Delete ${deleting?.name ?? "this donor"}?`}
        description="The donor is removed from the website and from staff records. This can't be undone."
        confirmText="Delete donor"
        pendingText="Deleting…"
        isDestructive
        isLoading={isDeleting}
      />
    </>
  );
}
