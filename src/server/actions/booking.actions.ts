"use server";

import { revalidatePath } from "next/cache";
import { createSafeAction } from "@/shared/lib/safe-action";
import { UserFacingError } from "../errors";
import { recordAudit } from "../services/audit.service";
import {
  approveBookingSchema,
  BookingTransitions,
  createGuestInquirySchema,
  ROOM_HOLDING_STATUSES,
  updateBookingStatusSchema,
} from "../validators/booking.schema";
import { notifyStaff } from "@/lib/email/notify";
import { sendEmail } from "@/lib/email/send";
import NoticeEmail from "@/lib/email/templates/NoticeEmail";
import { getSiteUrl } from "@/lib/site-url";

function refresh() {
  revalidatePath("/admin/bookings");
  revalidatePath("/portal/bookings");
}

export const submitBookingInquiryAction = createSafeAction(
  {
    schema: createGuestInquirySchema,
    role: "public",
    rateLimit: { key: "booking", limit: 5, window: "1h" },
  },
  async (input, { adminClient, user }) => {
    const { error } = await adminClient.from("bookings").insert({
      guest_id: user?.id ?? null,
      guest_name: input.guest_name,
      email: input.email,
      phone: input.phone,
      country: input.country || null,
      check_in: input.check_in,
      check_out: input.check_out,
      guests_count: input.guests_count,
      room_preference: input.room_preference || null,
      special_request: input.special_request || null,
      status: "Inquiry",
      payment_status: "Pending",
    });
    if (error) {
      throw new UserFacingError("We couldn't send your request. Please try again.");
    }

    await Promise.all([
      sendEmail({
        to: input.email,
        subject: "We received your homestay request — YAD Cambodia",
        template: NoticeEmail,
        props: {
          heading: "Your homestay request",
          lines: [
            `Dates: ${input.check_in} to ${input.check_out}, ${input.guests_count} guest(s).`,
            "We will check availability and email you the price and a payment link.",
          ],
        },
      }),
      notifyStaff("New homestay request", [
        `${input.check_in} to ${input.check_out}, ${input.guests_count} guest(s).`,
        "Review it under Admin > Bookings.",
      ]),
    ]);
    revalidatePath("/admin/bookings");
    return true;
  },
);

export const approveBookingAction = createSafeAction(
  { schema: approveBookingSchema, role: "admin" },
  async ({ id, roomId, amount }, { adminClient, user }) => {
    const { data: booking } = await adminClient
      .from("bookings")
      .select("check_in, check_out")
      .eq("id", id)
      .single();
    if (!booking) throw new UserFacingError("Booking not found.");

    // Two stays overlap when each starts before the other ends.
    const { data: clashes, error: clashError } = await adminClient
      .from("bookings")
      .select("id")
      .eq("room_id", roomId)
      .neq("id", id)
      .in("status", ROOM_HOLDING_STATUSES)
      .lt("check_in", booking.check_out)
      .gt("check_out", booking.check_in)
      .limit(1);
    if (clashError) throw clashError;
    if (clashes?.length) {
      throw new UserFacingError("That room is already booked for some of these dates.");
    }

    const { data: updated, error } = await adminClient
      .from("bookings")
      .update({
        room_id: roomId,
        amount,
        status: "Payment Pending",
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .in("status", ["Inquiry", "Availability Review"])
      .select("email")
      .maybeSingle();
    if (error) {
      // 23P01: the database refused an overlapping stay (concurrent approval).
      if (error.code === "23P01") {
        throw new UserFacingError("That room was just booked for these dates.");
      }
      throw error;
    }
    if (!updated) throw new UserFacingError("This booking has already been processed.");

    await recordAudit(user!.id, "APPROVE", "bookings", id, { roomId, amount });

    if (updated.email) {
      await sendEmail({
        to: updated.email,
        subject: "Your homestay is available — complete your payment",
        template: NoticeEmail,
        props: {
          heading: "Your homestay is available",
          lines: [
            `Dates: ${booking.check_in} to ${booking.check_out}.`,
            `Amount due: USD ${amount.toFixed(2)}.`,
          ],
          action: { label: "Pay now", url: `${getSiteUrl()}/payment?id=${id}&type=booking` },
        },
      });
    }
    refresh();
    return true;
  },
);

export const updateBookingStatusAction = createSafeAction(
  { schema: updateBookingStatusSchema, role: "admin" },
  async ({ id, status, expectedCurrentStatus }, { adminClient, user }) => {
    if (!BookingTransitions[expectedCurrentStatus].includes(status)) {
      throw new UserFacingError(
        `A booking cannot move from ${expectedCurrentStatus} to ${status}.`,
      );
    }

    const { data, error } = await adminClient
      .from("bookings")
      .update({
        status,
        // Staff confirm a booking only once payment is verified.
        ...(status === "Confirmed" ? { payment_status: "Paid" as const } : {}),
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .eq("status", expectedCurrentStatus)
      .select("email")
      .maybeSingle();
    if (error) throw error;
    if (!data) throw new UserFacingError("This booking changed. Refresh the page and retry.");

    await recordAudit(user!.id, "UPDATE_STATUS", "bookings", id, {
      from: expectedCurrentStatus,
      to: status,
    });

    if (status === "Confirmed" && data.email) {
      await sendEmail({
        to: data.email,
        subject: "Your homestay booking is confirmed — YAD Cambodia",
        template: NoticeEmail,
        props: {
          heading: "Booking confirmed",
          lines: ["We have verified your payment. We look forward to welcoming you."],
        },
      });
    }
    refresh();
    return true;
  },
);
