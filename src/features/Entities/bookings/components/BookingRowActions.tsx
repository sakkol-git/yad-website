"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { approveBookingAction, updateBookingStatusAction } from "@/server/actions/booking.actions";
import { BookingTransitions, type BookingStatusType } from "@/server/validators/booking.schema";
import { Button } from "@/shared/components/ui/Button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/components/ui/Dialog";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormSelect } from "@/shared/components/ui/FormSelect";
import type { Booking } from "./BookingsTable";

export interface RoomOption {
  id: string;
  name: string;
  capacity: number;
}

const LABELS: Partial<Record<BookingStatusType, string>> = {
  "Availability Review": "Start review",
  "Payment Pending": "Reject transfer",
  Confirmed: "Confirm payment",
  "Checked In": "Check in",
  "Checked Out": "Check out",
  Cancelled: "Cancel",
  "No Show": "No show",
};

export function BookingRowActions({ booking, rooms }: { booking: Booking; rooms: RoomOption[] }) {
  const [approving, setApproving] = useState(false);
  const [isPending, startTransition] = useTransition();
  const current = booking.status as BookingStatusType;
  const canApprove = current === "Inquiry" || current === "Availability Review";

  const move = (status: BookingStatusType) => {
    if (!confirm(`${LABELS[status] ?? status} for ${booking.guest_name}?`)) return;
    startTransition(async () => {
      const result = await updateBookingStatusAction({
        id: booking.id,
        status,
        expectedCurrentStatus: current,
      });
      if (result.success) toast.success("Booking updated");
      else toast.error(result.error);
    });
  };

  const approve = (formData: FormData) => {
    startTransition(async () => {
      const result = await approveBookingAction({
        id: booking.id,
        roomId: String(formData.get("roomId") ?? ""),
        amount: Number(formData.get("amount")),
      });
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      toast.success("Approved. The guest has been sent a payment link.");
      setApproving(false);
    });
  };

  return (
    <div className="flex flex-wrap justify-end gap-2">
      {canApprove && (
        <Button size="sm" onClick={() => setApproving(true)} disabled={isPending}>
          Approve
        </Button>
      )}
      {(BookingTransitions[current] ?? []).map((status) => (
        <Button
          key={status}
          size="sm"
          variant="outline"
          disabled={isPending}
          onClick={() => move(status)}
        >
          {LABELS[status] ?? status}
        </Button>
      ))}

      <Dialog open={approving} onOpenChange={setApproving}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve booking for {booking.guest_name}</DialogTitle>
          </DialogHeader>
          {rooms.length === 0 ? (
            <p className="text-sm">Add a room under Homestays before approving bookings.</p>
          ) : (
            <form action={approve} className="space-y-4 text-left">
              <p className="text-sm text-on-surface-variant">
                {booking.check_in} to {booking.check_out}, {booking.guests_count ?? "?"} guest(s).
                {booking.special_request ? ` Note: ${booking.special_request}` : ""}
              </p>
              <label className="block text-sm font-bold">
                Room
                <FormSelect name="roomId" required defaultValue="">
                  <option value="" disabled>
                    Choose a room
                  </option>
                  {rooms.map((room) => (
                    <option key={room.id} value={room.id}>
                      {room.name} (sleeps {room.capacity})
                    </option>
                  ))}
                </FormSelect>
              </label>
              <label className="block text-sm font-bold">
                Total amount (USD)
                <FormInput name="amount" type="number" min={1} step="0.01" required />
              </label>
              <div className="flex justify-end gap-3">
                <Button type="button" variant="ghost" onClick={() => setApproving(false)}>
                  Close
                </Button>
                <Button type="submit" disabled={isPending}>
                  {isPending ? "Saving..." : "Approve and send payment link"}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
