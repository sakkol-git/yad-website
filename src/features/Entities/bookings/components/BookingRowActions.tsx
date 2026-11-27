"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { toast } from "sonner";
import { approveBookingAction, updateBookingStatusAction } from "@/server/actions/booking.actions";
import { BookingTransitions, type BookingStatusType } from "@/server/validators/booking.schema";
import { RowActions } from "@/shared/components/admin/ui/RowActions";
import { ConfirmationDialog } from "@/shared/components/admin/feedback/ConfirmationDialog";
import { FormField } from "@/shared/components/admin/forms/FormField";
import { StaffFormDialog } from "@/shared/components/admin/forms/StaffFormDialog";
import { useStaffForm } from "@/shared/components/admin/forms/useStaffForm";
import { MoneyInput } from "@/shared/components/admin/forms/SpecialInputs";
import { FormSelect } from "@/shared/components/ui/FormSelect";
import { formatDateRange } from "@/shared/lib/format";
import { statusLabel } from "@/shared/lib/status";
import type { Booking } from "./BookingsTable";

export interface RoomOption {
  id: string;
  name: string;
  capacity: number;
}

/** What each move is called, and what staff see in the toast afterwards. */
const MOVES: Partial<Record<BookingStatusType, { label: string; done: string; danger?: boolean }>> =
  {
    "Availability Review": { label: "Start review", done: "Review started" },
    "Payment Pending": { label: "Reject transfer", done: "Transfer rejected", danger: true },
    Confirmed: { label: "Confirm payment", done: "Payment confirmed" },
    "Checked In": { label: "Check in", done: "Guest checked in" },
    "Checked Out": { label: "Check out", done: "Guest checked out" },
    Cancelled: { label: "Cancel booking", done: "Booking cancelled", danger: true },
    "No Show": { label: "Mark as no-show", done: "Marked as no-show", danger: true },
  };

const approveSchema = z.object({
  roomId: z.string().min(1, "Choose a room"),
  amount: z.number({ error: "Enter the total amount" }).positive("Enter an amount above 0"),
});

export function BookingRowActions({ booking, rooms }: { booking: Booking; rooms: RoomOption[] }) {
  const router = useRouter();
  const [approving, setApproving] = useState(false);
  const [moving, setMoving] = useState<BookingStatusType | null>(null);
  const [isPending, startTransition] = useTransition();
  const current = booking.status as BookingStatusType;
  const canApprove = current === "Inquiry" || current === "Availability Review";
  const moves = BookingTransitions[current] ?? [];
  const move = moving ? MOVES[moving] : undefined;

  const confirmMove = () => {
    if (!moving) return;
    const target = moving;
    startTransition(async () => {
      const result = await updateBookingStatusAction({
        id: booking.id,
        status: target,
        expectedCurrentStatus: current,
      });
      if (!result.success) {
        toast.error(
          result.error || "Couldn't update this booking. Refresh the page and try again.",
        );
        return;
      }
      toast.success(MOVES[target]?.done ?? "Booking updated");
      setMoving(null);
      router.refresh();
    });
  };

  const approval = useStaffForm({
    schema: approveSchema,
    prepare: (values) => ({
      ...values,
      amount: values.amount === "" ? NaN : Number(values.amount),
    }),
    successMessage: "Booking approved. The guest has been sent a payment link.",
    onSuccess: () => setApproving(false),
    onSubmit: (values) =>
      approveBookingAction({
        id: booking.id,
        roomId: String(values.roomId),
        amount: Number(values.amount),
      }),
  });

  const primaryMove = moves.find((status) => !MOVES[status]?.danger);
  const primary = canApprove
    ? { label: "Approve", onClick: () => setApproving(true) }
    : primaryMove
      ? {
          label: MOVES[primaryMove]?.label ?? statusLabel(primaryMove),
          onClick: () => setMoving(primaryMove),
        }
      : undefined;

  return (
    <>
      <RowActions
        name={booking.guest_name}
        disabled={isPending}
        primary={primary}
        items={moves
          .filter((status) => status !== (canApprove ? undefined : primaryMove))
          .map((status) => ({
            label: MOVES[status]?.label ?? statusLabel(status),
            tone: MOVES[status]?.danger ? ("danger" as const) : undefined,
            onSelect: () => setMoving(status),
          }))}
      />

      <ConfirmationDialog
        isOpen={!!moving}
        onClose={() => setMoving(null)}
        onConfirm={confirmMove}
        title={`${move?.label ?? "Update booking"} for ${booking.guest_name}?`}
        description={`The booking for ${formatDateRange(booking.check_in, booking.check_out)} will be marked as ${statusLabel(moving).toLowerCase()}.`}
        confirmText={move?.label ?? "Update booking"}
        pendingText="Saving…"
        isDestructive={!!move?.danger}
        isLoading={isPending}
      />

      <StaffFormDialog
        open={approving}
        onClose={() => setApproving(false)}
        title={`Approve booking for ${booking.guest_name}`}
        description={`${formatDateRange(booking.check_in, booking.check_out)}, ${booking.guests_count ?? "unknown number of"} guest(s).${booking.special_request ? ` Request: ${booking.special_request}` : ""}`}
        submitLabel="Approve and send payment link"
        form={approval}
        labels={{ roomId: "Room", amount: "Total amount" }}
      >
        {rooms.length === 0 ? (
          <p>Add a room under Homestays before approving bookings.</p>
        ) : (
          <>
            <FormField
              label="Room"
              htmlFor={approval.fieldId("roomId")}
              error={approval.errors.roomId}
            >
              <FormSelect inputSize="md" name="roomId" required defaultValue="">
                <option value="" disabled>
                  Choose a room
                </option>
                {rooms.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name} (sleeps {room.capacity})
                  </option>
                ))}
              </FormSelect>
            </FormField>
            <FormField
              label="Total amount"
              htmlFor={approval.fieldId("amount")}
              description="The guest is asked to pay this amount."
              error={approval.errors.amount}
            >
              <MoneyInput name="amount" min={1} required />
            </FormField>
          </>
        )}
      </StaffFormDialog>
    </>
  );
}
