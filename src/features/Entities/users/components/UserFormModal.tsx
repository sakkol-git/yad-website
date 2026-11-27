"use client";

import { z } from "zod";
import { createUser, updateUser } from "@/server/actions/user.actions";
import { createUserSchema } from "@/server/validators/user.schema";
import { FormField } from "@/shared/components/admin/forms/FormField";
import { StaffFormDialog } from "@/shared/components/admin/forms/StaffFormDialog";
import { useStaffForm } from "@/shared/components/admin/forms/useStaffForm";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormSelect } from "@/shared/components/ui/FormSelect";

interface User {
  id: string;
  email: string;
  role: string;
}

interface UserFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  initialData?: User | null;
}

const LABELS = { email: "Email", password: "Temporary password", role: "Access" };
const roleSchema = z.object({ role: z.enum(["admin", "manager", "user"]) });

const ROLE_HELP =
  "Administrators can use every staff page. Managers can edit events, programs, members and partners, and view donations and bookings. Users only see their own portal.";

/** Adds an account, or changes an existing account's access. */
export function UserFormModal({ isOpen, onClose, mode, initialData }: UserFormModalProps) {
  const editing = mode === "edit" && initialData ? initialData : null;
  const form = useStaffForm({
    schema: editing ? roleSchema : createUserSchema,
    successMessage: editing ? "Access changed" : "User added",
    onSuccess: onClose,
    onSubmit: (values, formData) =>
      editing
        ? updateUser({ userId: editing.id, role: values.role as "admin" | "manager" | "user" })
        : createUser(null, formData),
  });
  const id = form.fieldId;

  return (
    <StaffFormDialog
      open={isOpen}
      onClose={onClose}
      title={editing ? `Change access for ${editing.email}` : "Add user"}
      description={
        editing ? undefined : "The person signs in with this email and the temporary password."
      }
      submitLabel={editing ? "Change access" : "Add user"}
      form={form}
      labels={LABELS}
    >
      {!editing && (
        <>
          <FormField label={LABELS.email} htmlFor={id("email")} error={form.errors.email}>
            <FormInput inputSize="md" name="email" type="email" autoComplete="off" required />
          </FormField>
          <FormField
            label={LABELS.password}
            htmlFor={id("password")}
            description="At least 8 characters. Share it privately; the person should change it after signing in."
            error={form.errors.password}
          >
            <FormInput
              inputSize="md"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </FormField>
        </>
      )}
      <FormField
        label={LABELS.role}
        htmlFor={id("role")}
        description={ROLE_HELP}
        error={form.errors.role}
      >
        <FormSelect inputSize="md" name="role" defaultValue={initialData?.role ?? "user"}>
          <option value="admin">Administrator</option>
          <option value="manager">Manager</option>
          <option value="user">User</option>
        </FormSelect>
      </FormField>
    </StaffFormDialog>
  );
}
