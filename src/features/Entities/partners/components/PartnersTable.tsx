"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { PartnerFormModal } from "./PartnerFormModal";
import { deletePartner } from "@/server/actions/partner.actions";
import { DataTable, ColumnDef } from "@/shared/components/ui/DataTable";
import { FilterBar } from "@/shared/components/admin/data/FilterBar";
import { RowActions } from "@/shared/components/admin/ui/RowActions";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { ConfirmationDialog } from "@/shared/components/admin/feedback/ConfirmationDialog";
import { useCreateParam } from "@/shared/hooks/useUrlParams";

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

export function PartnersTable({
  partners,
  count,
  page,
  pageSize,
  isFiltered = false,
}: {
  partners: Partner[];
  count?: number | null;
  page?: number;
  pageSize?: number;
  isFiltered?: boolean;
}) {
  const router = useRouter();
  const create = useCreateParam();
  const [editing, setEditing] = useState<Partner | null>(null);
  const [deleting, setDeleting] = useState<Partner | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!deleting) return;
    setIsDeleting(true);
    try {
      const result = await deletePartner({ id: deleting.id });
      if (!result.success) {
        toast.error(
          result.error || "Couldn't delete this partner. Refresh the page and try again.",
        );
        return;
      }
      toast.success("Partner deleted");
      setDeleting(null);
      router.refresh();
    } catch {
      toast.error("Couldn't delete this partner. Check your connection and try again.");
    } finally {
      setIsDeleting(false);
    }
  }

  const columns: ColumnDef<Partner>[] = [
    {
      id: "organisation",
      header: "Organisation",
      cell: (partner) => <span className="font-semibold">{partner.name}</span>,
    },
    {
      id: "contact",
      header: "Contact",
      cell: (partner) =>
        partner.contact_person || partner.email || partner.phone ? (
          <div className="space-y-0.5">
            {partner.contact_person && <p>{partner.contact_person}</p>}
            {partner.email && <p className="text-xs text-on-surface-variant">{partner.email}</p>}
            {partner.phone && <p className="text-xs text-on-surface-variant">{partner.phone}</p>}
          </div>
        ) : (
          <span className="text-on-surface-variant">—</span>
        ),
    },
    {
      id: "type",
      header: "Type",
      cell: (partner) =>
        partner.partnership_type || <span className="text-on-surface-variant">—</span>,
    },
    {
      id: "actions",
      header: <span className="sr-only">Actions</span>,
      align: "right",
      enableHiding: false,
      cell: (partner) => (
        <RowActions
          name={partner.name}
          primary={{
            label: "Edit",
            onClick: () => setEditing(partner),
            ariaLabel: `Edit ${partner.name}`,
          }}
          items={[
            { label: "Delete partner", tone: "danger", onSelect: () => setDeleting(partner) },
          ]}
        />
      ),
    },
  ];

  return (
    <>
      <DataTable
        label="Partners"
        noun="partners"
        columns={columns}
        data={partners}
        keyExtractor={(p) => p.id}
        count={count}
        page={page}
        pageSize={pageSize}
        isFiltered={isFiltered}
        onRowClick={setEditing}
        toolbar={
          <FilterBar
            bare
            searchLabel="Search partners"
            searchPlaceholder="Search by name, contact or email"
          />
        }
        empty={{ title: "No partners yet.", action: <AddRecordButton label="Add partner" /> }}
        noResults={{ title: "No partners match this search." }}
      />

      <PartnerFormModal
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
        title={`Delete ${deleting?.name ?? "this partner"}?`}
        description="The partner is removed from the website and from staff records. This can't be undone."
        confirmText="Delete partner"
        pendingText="Deleting…"
        isDestructive
        isLoading={isDeleting}
      />
    </>
  );
}
