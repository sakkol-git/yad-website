"use client";

import { createRoomAction, updateRoomAction } from "@/server/actions/room.actions";
import { roomDataSchema } from "@/server/validators/room.schema";
import { FormField } from "@/shared/components/admin/forms/FormField";
import { StaffFormDialog } from "@/shared/components/admin/forms/StaffFormDialog";
import { useStaffForm } from "@/shared/components/admin/forms/useStaffForm";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormSelect } from "@/shared/components/ui/FormSelect";
import type { Room } from "./HomestaysTable";

const LABELS = { name: "Room name", capacity: "Sleeps", status: "Status" };
type RoomStatus = "Available" | "Occupied" | "Maintenance";

/** "Add room", or "Edit" when a room is given. */
export function RoomFormModal({
  room,
  open,
  onClose,
}: {
  room?: Room;
  open: boolean;
  onClose: () => void;
}) {
  const form = useStaffForm({
    schema: roomDataSchema,
    successMessage: room ? "Changes saved" : "Room added",
    onSuccess: onClose,
    onSubmit: (values) => {
      const data = {
        name: String(values.name ?? ""),
        capacity: Number(values.capacity),
        status: String(values.status) as RoomStatus,
      };
      return room ? updateRoomAction({ id: room.id, data }) : createRoomAction(data);
    },
  });
  const id = form.fieldId;
  return (
    <StaffFormDialog
      open={open}
      onClose={onClose}
      size="sm"
      title={room ? `Edit ${room.name}` : "Add room"}
      submitLabel={room ? "Save changes" : "Add room"}
      form={form}
      labels={LABELS}
    >
      <FormField label={LABELS.name} htmlFor={id("name")} error={form.errors.name}>
        <FormInput inputSize="md" name="name" required maxLength={100} defaultValue={room?.name} />
      </FormField>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label={LABELS.capacity}
          htmlFor={id("capacity")}
          description="Guests, 1 to 20."
          error={form.errors.capacity}
        >
          <FormInput
            inputSize="md"
            name="capacity"
            type="number"
            inputMode="numeric"
            min={1}
            max={20}
            required
            className="tabular-nums"
            defaultValue={room?.capacity ?? 2}
          />
        </FormField>
        <FormField label={LABELS.status} htmlFor={id("status")} error={form.errors.status}>
          <FormSelect inputSize="md" name="status" defaultValue={room?.status ?? "Available"}>
            <option value="Available">Available</option>
            <option value="Occupied">Occupied</option>
            <option value="Maintenance">Maintenance</option>
          </FormSelect>
        </FormField>
      </div>
    </StaffFormDialog>
  );
}
