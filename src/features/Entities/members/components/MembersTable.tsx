"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ConfirmationDialog } from "@/shared/components/admin/feedback/ConfirmationDialog";
import { MemberFormModal } from "./MemberFormModal";
import { deleteMember } from "@/server/actions/member.actions";
import { DataTable, ColumnDef } from "@/shared/components/ui/DataTable";
import { FilterBar } from "@/shared/components/admin/data/FilterBar";
import { StatusBadge } from "@/shared/components/admin/data/StatusBadge";
import { RowActions } from "@/shared/components/admin/ui/RowActions";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { useCreateParam } from "@/shared/hooks/useUrlParams";

interface Member {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  type: string;
  status: string;
  bio: string | null;
  avatar_url?: string | null;
}

const option = (value: string) => ({ value, label: value });

export function MembersTable({
  members,
  count,
  page,
  pageSize,
  filtered = false,
}: {
  members: Member[];
  count?: number | null;
  page?: number;
  pageSize?: number;
  filtered?: boolean;
}) {
  const router = useRouter();
  const create = useCreateParam();
  const [editing, setEditing] = useState<Member | null>(null);
  const [deleting, setDeleting] = useState<Member | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const fullName = (member: Member | null) =>
    member ? `${member.first_name} ${member.last_name}`.trim() : "";

  async function handleDelete() {
    if (!deleting || isDeleting) return;
    setIsDeleting(true);
    try {
      const result = await deleteMember({ id: deleting.id });
      if (!result.success) {
        toast.error(result.error || "Couldn't delete this member. Refresh the page and try again.");
        return;
      }
      toast.success("Member deleted");
      setDeleting(null);
      router.refresh();
    } catch {
      toast.error("Couldn't delete this member. Check your connection and try again.");
    } finally {
      setIsDeleting(false);
    }
  }

  const columns: ColumnDef<Member>[] = [
    {
      id: "name",
      header: "Name",
      cell: (member) => <span className="font-semibold">{fullName(member)}</span>,
    },
    {
      id: "email",
      header: "Email",
      cell: (member) => member.email || <span className="text-on-surface-variant">—</span>,
    },
    { id: "type", header: "Type", accessorKey: "type" },
    {
      id: "status",
      header: "Status",
      cell: (member) => <StatusBadge domain="member" value={member.status} />,
    },
    {
      id: "actions",
      header: <span className="sr-only">Actions</span>,
      align: "right",
      enableHiding: false,
      cell: (member) => (
        <RowActions
          name={fullName(member)}
          primary={{
            label: "Edit",
            onClick: () => setEditing(member),
            ariaLabel: `Edit ${fullName(member)}`,
          }}
          items={[{ label: "Delete member", tone: "danger", onSelect: () => setDeleting(member) }]}
        />
      ),
    },
  ];

  return (
    <>
      <DataTable
        label="Members"
        noun="members"
        columns={columns}
        data={members}
        keyExtractor={(m) => m.id}
        count={count}
        page={page}
        pageSize={pageSize}
        isFiltered={filtered}
        onRowClick={setEditing}
        rowClassName={(member) =>
          member.status.trim().toLowerCase() === "inactive"
            ? "text-error [&>td]:bg-error-container/40 hover:[&>td]:bg-error-container/70"
            : undefined
        }
        toolbar={
          <FilterBar
            bare
            searchLabel="Search members"
            searchPlaceholder="Search by name or email"
            filters={[
              {
                param: "type",
                label: "Member type",
                allLabel: "All types",
                options: ["Founder", "Resident", "Alumni"].map(option),
              },
              {
                param: "status",
                label: "Member status",
                allLabel: "All statuses",
                options: ["Pending", "Active", "Inactive", "Archived"].map(option),
              },
            ]}
          />
        }
        empty={{ title: "No members yet.", action: <AddRecordButton label="Add member" /> }}
        noResults={{ title: "No members match these filters." }}
      />

      <ConfirmationDialog
        isOpen={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title={`Delete ${fullName(deleting) || "this member"}?`}
        description="The member is removed from the team pages and from staff records. This can't be undone."
        confirmText="Delete member"
        pendingText="Deleting…"
        isDestructive
        isLoading={isDeleting}
      />

      <MemberFormModal
        key={editing?.id ?? "new"}
        isOpen={create.isOpen || !!editing}
        mode={editing ? "edit" : "create"}
        initialData={editing}
        onClose={() => (editing ? setEditing(null) : create.close())}
      />
    </>
  );
}
