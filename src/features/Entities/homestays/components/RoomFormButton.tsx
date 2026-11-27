"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { createRoomAction, updateRoomAction } from "@/server/actions/room.actions";
import { Button } from "@/shared/components/ui/Button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/components/ui/Dialog";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormSelect } from "@/shared/components/ui/FormSelect";
import type { Room } from "./HomestaysTable";

/** "Add room" button, or "Edit" when a room is given. */
export function RoomFormButton({ room }: { room?: Room }) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const submit = (formData: FormData) => {
    const data = {
      name: String(formData.get("name") ?? ""),
      capacity: Number(formData.get("capacity")),
      status: String(formData.get("status")) as "Available" | "Occupied" | "Maintenance",
    };
    startTransition(async () => {
      const result = room
        ? await updateRoomAction({ id: room.id, data })
        : await createRoomAction(data);
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      toast.success(room ? "Room updated" : "Room added");
      setOpen(false);
    });
  };

  return (
    <>
      <Button variant={room ? "outline" : "default"} size="sm" onClick={() => setOpen(true)}>
        {room ? "Edit" : "Add Room"}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{room ? "Edit room" : "Add room"}</DialogTitle>
          </DialogHeader>
          <form action={submit} className="space-y-4 text-left">
            <label className="block text-sm font-bold">
              Name
              <FormInput name="name" required defaultValue={room?.name} />
            </label>
            <label className="block text-sm font-bold">
              Capacity
              <FormInput
                name="capacity"
                type="number"
                min={1}
                max={20}
                required
                defaultValue={room?.capacity ?? 2}
              />
            </label>
            <label className="block text-sm font-bold">
              Status
              <FormSelect name="status" defaultValue={room?.status ?? "Available"}>
                <option value="Available">Available</option>
                <option value="Occupied">Occupied</option>
                <option value="Maintenance">Maintenance</option>
              </FormSelect>
            </label>
            <div className="flex justify-end gap-3">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Saving..." : "Save"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
