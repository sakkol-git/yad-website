"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { UserFormModal } from "./UserFormModal";
import { removeStaffAccess } from "@/server/actions/user.actions";
import { DataTable, ColumnDef } from "@/shared/components/ui/DataTable";
import { ConfirmationDialog } from "@/shared/components/admin/feedback/ConfirmationDialog";
import { FilterBar } from "@/shared/components/admin/data/FilterBar";
import { StatusBadge } from "@/shared/components/admin/data/StatusBadge";
import { RowActions } from "@/shared/components/admin/ui/RowActions";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { useCreateParam } from "@/shared/hooks/useUrlParams";
import { formatDate, formatDateTime } from "@/shared/lib/format";

interface User {
  id: string;
  email: string;
  role: string;
  created_at: string;
  last_sign_in_at?: string;
}

const ROLE_NAMES: Record<string, string> = {
  admin: "Administrator",
  manager: "Manager",
};

export function UsersTable({
  users,
  count,
  page,
  pageSize,
  isFiltered = false,
}: {
  users: User[];
  count?: number | null;
  page?: number;
  pageSize?: number;
  isFiltered?: boolean;
}) {
  const router = useRouter();
  const create = useCreateParam();
  const [editing, setEditing] = useState<User | null>(null);
  const [removing, setRemoving] = useState<User | null>(null);
  const [isRemoving, setIsRemoving] = useState(false);

  async function handleRemove() {
    if (!removing) return;
    setIsRemoving(true);
    try {
      const result = await removeStaffAccess({ userId: removing.id });
      if (!result.success) {
        toast.error(result.error || "Couldn't remove access. Refresh the page and try again.");
        return;
      }
      toast.success("Access removed");
      setRemoving(null);
      router.refresh();
    } catch {
      toast.error("Couldn't remove access. Check your connection and try again.");
    } finally {
      setIsRemoving(false);
    }
  }

  const columns: ColumnDef<User>[] = [
    {
      id: "email",
      header: "Email",
      cell: (user) => <span className="font-semibold">{user.email}</span>,
    },
    {
      id: "role",
      header: "Access",
      cell: (user) => (
        <StatusBadge domain="role" value={user.role} label={ROLE_NAMES[user.role] ?? user.role} />
      ),
    },
    { id: "created", header: "Account created", cell: (user) => formatDate(user.created_at) },
    {
      id: "last_signin",
      header: "Last signed in",
      cell: (user) => formatDateTime(user.last_sign_in_at, "Never signed in"),
    },
    {
      id: "actions",
      header: <span className="sr-only">Actions</span>,
      align: "right",
      enableHiding: false,
      cell: (user) => (
        <RowActions
          name={user.email}
          primary={{
            label: "Change access",
            onClick: () => setEditing(user),
            ariaLabel: `Change access for ${user.email}`,
          }}
          items={[{ label: "Remove access", tone: "danger", onSelect: () => setRemoving(user) }]}
        />
      ),
    },
  ];

  return (
    <>
      <DataTable
        label="Users"
        noun="users"
        density="compact"
        columns={columns}
        data={users}
        keyExtractor={(u) => u.id}
        count={count}
        page={page}
        pageSize={pageSize}
        isFiltered={isFiltered}
        toolbar={
          <FilterBar
            bare
            searchLabel="Search users"
            searchPlaceholder="Search by email or access"
          />
        }
        empty={{ title: "No users yet.", action: <AddRecordButton label="Add user" /> }}
        noResults={{ title: "No users match this search." }}
      />

      <UserFormModal
        key={editing?.id ?? "new"}
        isOpen={create.isOpen || !!editing}
        mode={editing ? "edit" : "create"}
        initialData={editing}
        onClose={() => (editing ? setEditing(null) : create.close())}
      />

      <ConfirmationDialog
        isOpen={!!removing}
        onClose={() => setRemoving(null)}
        onConfirm={handleRemove}
        title={`Remove access for ${removing?.email ?? "this user"}?`}
        description="They can no longer use the staff pages. Their account and activity history are kept. Add the same email again to restore access."
        confirmText="Remove access"
        pendingText="Removing…"
        isDestructive
        isLoading={isRemoving}
      />
    </>
  );
}
