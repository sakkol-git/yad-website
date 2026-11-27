"use client";

import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { ConfirmationDialog } from "@/shared/components/admin/feedback/ConfirmationDialog";
import { toast } from "sonner";
import { Button } from "@/shared/components/ui/Button";
import { MemberFormModal } from "./MemberFormModal";
import { deleteMember } from "@/server/actions/member.actions";
import { DataTable, ColumnDef } from "@/shared/components/ui/DataTable";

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

export function MembersTable({
  members,
  count,
  page,
  filtered = false,
}: {
  members: Member[];
  count?: number | null;
  page?: number;
  filtered?: boolean;
}) {
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    mode: "create" | "edit";
    member: Member | null;
  }>({
    isOpen: false,
    mode: "create",
    member: null,
  });

  const [isDeleting, setIsDeleting] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState<Member | null>(null);

  const openCreate = () => setModalState({ isOpen: true, mode: "create", member: null });
  const openEdit = (member: Member) => setModalState({ isOpen: true, mode: "edit", member });
  const closeModal = () => setModalState({ ...modalState, isOpen: false });

  async function handleDelete() {
    if (!memberToDelete || isDeleting) return;

    setIsDeleting(true);
    try {
      const result = await deleteMember({ id: memberToDelete.id });
      if (!result.success || result.error) throw new Error(result.error || "Failed to delete");
      setMemberToDelete(null);
      toast.success("Member deleted successfully");
    } catch (error) {
      toast.error("Failed to delete member");
    } finally {
      setIsDeleting(false);
    }
  }

  const columns: ColumnDef<Member>[] = [
    {
      header: "Name",
      cell: (member) => (
        <span className="font-bold">
          {member.first_name} {member.last_name}
        </span>
      ),
    },
    {
      header: "Email",
      accessorKey: "email",
    },
    {
      header: "Type",
      accessorKey: "type",
    },
    {
      header: "Status",
      cell: (member) => (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider
          ${
            member.status === "Active"
              ? "bg-primary-container text-on-primary-container"
              : member.status === "Pending"
                ? "bg-secondary-container text-on-secondary-container"
                : member.status === "Inactive"
                  ? "bg-surface-variant text-on-surface-variant"
                  : "bg-error-container text-on-error-container"
          }`}
        >
          {member.status}
        </span>
      ),
    },
    {
      header: <div className="text-right">Actions</div>,
      cell: (member) => (
        <div className="flex justify-end gap-2">
          <button
            onClick={() => openEdit(member)}
            className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-full transition-colors flex items-center justify-center"
            aria-label={`Edit ${member.first_name} ${member.last_name}`}
          >
            <Pencil aria-hidden="true" className="size-5" />
          </button>
          <button
            onClick={() => setMemberToDelete(member)}
            disabled={isDeleting}
            className="p-2 text-on-surface-variant hover:text-error hover:bg-error-container/50 rounded-full transition-colors flex items-center justify-center disabled:opacity-50"
            aria-label={`Delete ${member.first_name} ${member.last_name}`}
          >
            <Trash2 aria-hidden="true" className="size-5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-headline-lg font-bold text-on-surface">Members</h1>
          <p className="text-on-surface-variant font-medium mt-1">
            Manage organization members and alumni.
          </p>
        </div>
        <Button
          variant="default"
          className=" shadow-md flex items-center gap-2 hover:scale-105"
          onClick={openCreate}
        >
          <span className="material-symbols-outlined text-xl">person_add</span>
          Add Member
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={members}
        keyExtractor={(m) => m.id}
        emptyMessage={filtered ? "No members match this search." : "No members have been added."}
        count={count}
        page={page}
      />

      <ConfirmationDialog
        isOpen={!!memberToDelete}
        onClose={() => setMemberToDelete(null)}
        onConfirm={handleDelete}
        title="Delete member?"
        description={`Permanently remove ${memberToDelete?.first_name ?? ""} ${memberToDelete?.last_name ?? ""} from the member records.`}
        confirmText="Delete member"
        isDestructive
        isLoading={isDeleting}
      />

      <MemberFormModal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        mode={modalState.mode}
        initialData={modalState.member}
      />
    </>
  );
}
