import { z } from "zod";
import { paginationShape } from "./pagination.schema";

export const MAX_GUESTS = 4;

export const getBookingsSchema = z.object({
  ...paginationShape,
  status: z.string().optional(),
  paymentStatus: z.string().optional(),
});

export type GetBookingsInput = z.infer<typeof getBookingsSchema>;

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date")
  .refine((d) => !Number.isNaN(Date.parse(d)), "Invalid date");

/** Yesterday in UTC, so "today" is valid in every timezone. */
const earliestCheckIn = () => new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);

// Stage 1: guest inquiry from the public site
export const createGuestInquirySchema = z
  .object({
    guest_name: z.string().trim().min(1, "Name is required").max(200),
    email: z.string().email("Invalid email").max(254),
    phone: z.string().trim().min(5, "Phone is required").max(50),
    country: z.string().trim().max(100).optional(),
    check_in: isoDate,
    check_out: isoDate,
    guests_count: z.coerce.number().int().min(1).max(MAX_GUESTS),
    room_preference: z.string().trim().max(200).optional(),
    special_request: z.string().trim().max(2000).optional(),
    /** Honeypot: people never see this field, so it must stay empty. */
    website: z.string().max(0, "Submission rejected").optional(),
  })
  .refine((d) => d.check_in >= earliestCheckIn(), {
    message: "Check-in date cannot be in the past",
    path: ["check_in"],
  })
  .refine((d) => d.check_out > d.check_in, {
    message: "Check-out must be after check-in",
    path: ["check_out"],
  });

export type CreateGuestInquiryInput = z.input<typeof createGuestInquirySchema>;

// Stage 2: staff assign a room and price
export const approveBookingSchema = z.object({
  id: z.string().uuid(),
  roomId: z.string().uuid("Choose a room"),
  amount: z.coerce.number().min(1, "Enter the amount to be paid").max(100_000),
});

export const BOOKING_STATUSES = [
  "Inquiry",
  "Availability Review",
  "Payment Pending",
  "Pending Confirmation",
  "Reserved",
  "Confirmed",
  "Checked In",
  "Checked Out",
  "Cancelled",
  "No Show",
] as const;

export type BookingStatusType = (typeof BOOKING_STATUSES)[number];

/**
 * Inquiry/Availability Review -> (approve) -> Payment Pending
 * Payment Pending -> Pending Confirmation (guest submits a transfer) or Confirmed
 * Pending Confirmation -> Confirmed (verified) or back to Payment Pending (rejected)
 * Approval is a separate action because it needs a room and an amount.
 */
export const BookingTransitions: Record<BookingStatusType, BookingStatusType[]> = {
  Inquiry: ["Availability Review", "Cancelled"],
  "Availability Review": ["Cancelled"],
  "Payment Pending": ["Confirmed", "Cancelled"],
  "Pending Confirmation": ["Confirmed", "Payment Pending", "Cancelled"],
  Reserved: ["Confirmed", "Checked In", "Cancelled"],
  Confirmed: ["Checked In", "Cancelled", "No Show"],
  "Checked In": ["Checked Out"],
  "Checked Out": [],
  Cancelled: [],
  "No Show": [],
};

/** Bookings in these states hold their room for their dates. */
export const ROOM_HOLDING_STATUSES: BookingStatusType[] = [
  "Payment Pending",
  "Pending Confirmation",
  "Reserved",
  "Confirmed",
  "Checked In",
];

export const updateBookingStatusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(BOOKING_STATUSES),
  expectedCurrentStatus: z.enum(BOOKING_STATUSES),
});
