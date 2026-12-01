import { describe, expect, it } from "vitest";
import {
  approveBookingSchema,
  BookingTransitions,
  createGuestInquirySchema,
} from "@/server/validators/booking.schema";
import { toUserMessage, UserFacingError } from "@/server/errors";

const inDays = (n: number) => new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);
const inquiry = {
  guest_name: "Jane Doe",
  email: "jane@example.com",
  phone: "012345678",
  check_in: inDays(10),
  check_out: inDays(12),
  guests_count: 2,
};

describe("homestay request rules", () => {
  it("accepts a normal request", () => {
    expect(createGuestInquirySchema.safeParse(inquiry).success).toBe(true);
  });

  it.each([
    ["past check-in", { check_in: inDays(-5) }],
    ["check-out before check-in", { check_out: inDays(9) }],
    ["too many guests", { guests_count: 9 }],
    ["filled honeypot", { website: "http://spam.example" }],
  ])("rejects %s", (_name, change) => {
    expect(createGuestInquirySchema.safeParse({ ...inquiry, ...change }).success).toBe(false);
  });

  it("accepts a room assignment without a price", () => {
    const id = "00000000-0000-4000-8000-000000000001";
    expect(approveBookingSchema.safeParse({ id, roomId: id }).success).toBe(true);
  });

  it("requires room assignment to confirm and keeps finished states closed", () => {
    expect(BookingTransitions.Inquiry).not.toContain("Payment Pending");
    expect(BookingTransitions.Inquiry).not.toContain("Confirmed");
    for (const done of ["Checked Out", "Cancelled", "No Show"] as const) {
      expect(BookingTransitions[done]).toEqual([]);
    }
  });
});

describe("error messages", () => {
  it("shows user-facing messages and hides internal ones", () => {
    expect(toUserMessage(new UserFacingError("Too many"))).toBe("Too many");
    expect(toUserMessage(new Error("relation does not exist"))).not.toContain("relation");
  });
});
