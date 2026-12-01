"use client";

import { z } from "zod";
import { addStaff, changeStaffRole } from "@/server/actions/user.actions";
import { addStaffSchema } from "@/server/validators/user.schema";
import type { StaffRole } from "@/server/permissions/roles";
import { FormField } from "@/shared/components/ui/FormField";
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

const LABELS = { email: "Email", confirmEmail: "Confirm email", role: "Access" };
const roleSchema = z.object({ role: z.enum(["admin", "manager"]) });

const ROLE_HELP =
  "Administrators can use every staff page. Managers can edit events, programs, members and partners, and view donations and bookings.";

/** Gives a Google account staff access, or changes the access it has. */
export function UserFormModal({ isOpen, onClose, mode, initialData }: UserFormModalProps) {
  const editing = mode === "edit" && initialData ? initialData : null;
  const form = useStaffForm({
    schema: editing ? roleSchema : addStaffSchema,
    successMessage: editing ? "Access changed" : "User added",
    onSuccess: onClose,
    onSubmit: (values, formData) =>
      editing
        ? changeStaffRole({ userId: editing.id, role: values.role as StaffRole })
        : addStaff(null, formData),
  });
  const id = form.fieldId;

  return (
    <StaffFormDialog
      open={isOpen}
      onClose={onClose}
      title={editing ? `Change access for ${editing.email}` : "Add user"}
      description={
        editing
          ? undefined
          : "The person signs in with Google using this email address. No password is needed."
      }
      submitLabel={editing ? "Change access" : "Add user"}
      form={form}
      labels={LABELS}
    >
      {!editing && (
        <>
          <FormField
            label={LABELS.email}
            htmlFor={id("email")}
            description="The address of their Google account, exactly as Google shows it, including any dots."
            error={form.errors.email}
          >
            <FormInput inputSize="md" name="email" type="email" autoComplete="off" required />
          </FormField>
          <FormField
            label={LABELS.confirmEmail}
            htmlFor={id("confirmEmail")}
            description="Type it again. Whoever owns this address will have staff access."
            error={form.errors.confirmEmail}
          >
            <FormInput
              inputSize="md"
              name="confirmEmail"
              type="email"
              autoComplete="off"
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
        <FormSelect inputSize="md" name="role" defaultValue={initialData?.role ?? "manager"}>
          <option value="admin">Administrator</option>
          <option value="manager">Manager</option>
        </FormSelect>
      </FormField>
    </StaffFormDialog>
  );
}
