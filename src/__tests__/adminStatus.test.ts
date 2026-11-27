import { describe, expect, it } from "vitest";
import { STATUS_VALUES, statusLabel, statusTone, type StatusDomain } from "@/shared/lib/status";
import { BOOKING_STATUSES } from "@/server/validators/booking.schema";
import { DONATION_STATUSES } from "@/server/repositories/donations";
import type { Database } from "@/shared/types/supabase";

type Tables = Database["public"]["Tables"];
type StatusOf<T extends keyof Tables> = Tables[T]["Row"] extends { status: infer S } ? S : never;

// Listing each union by hand makes TypeScript fail here when the database adds a status.
const fromDatabase: Record<StatusDomain, readonly string[]> = {
  application: [
    "pending",
    "reviewed",
    "accepted",
    "rejected",
  ] satisfies StatusOf<"student_applications">[],
  volunteer: [
    "Pending",
    "Approved",
    "Rejected",
    "Completed",
  ] satisfies StatusOf<"event_volunteers">[],
  inquiry: ["Pending", "Reviewed", "Contacted", "Closed"] satisfies StatusOf<"inquiries">[],
  program: ["Upcoming", "Active", "Completed", "Archived"] satisfies StatusOf<"programs">[],
  event: ["Upcoming", "Ongoing", "Completed", "Cancelled"] satisfies StatusOf<"events">[],
  booking: BOOKING_STATUSES,
  payment: ["Pending", "Paid", "Refunded"] satisfies Tables["bookings"]["Row"]["payment_status"][],
  room: ["Available", "Occupied", "Maintenance"] satisfies StatusOf<"rooms">[],
  donor: ["Active", "Archived"] satisfies StatusOf<"donors">[],
  donation: DONATION_STATUSES,
  member: ["Active", "Inactive", "Pending", "Archived"] satisfies StatusOf<"members">[],
  role: ["admin", "manager", "user"],
};

describe("status tones", () => {
  for (const [domain, values] of Object.entries(fromDatabase) as [StatusDomain, string[]][]) {
    it(`maps every ${domain} status on purpose`, () => {
      for (const value of values) {
        expect(STATUS_VALUES[domain]).toContain(value.toLowerCase());
      }
    });
  }

  it("keeps amber for work that waits on staff", () => {
    expect(statusTone("booking", "Pending Confirmation")).toBe("warning");
    expect(statusTone("donation", "Processing")).toBe("warning");
    expect(statusTone("application", "pending")).toBe("warning");
    expect(statusTone("booking", "Payment Pending")).toBe("info");
    expect(statusTone("payment", "Paid")).toBe("success");
    expect(statusTone("room", "Occupied")).toBe("info");
  });

  it("treats unknown or missing values as neutral", () => {
    expect(statusTone("event", "Postponed")).toBe("neutral");
    expect(statusTone("event", null)).toBe("neutral");
  });

  it("labels statuses in sentence case", () => {
    expect(statusLabel("Pending Confirmation")).toBe("Pending confirmation");
    expect(statusLabel("accepted")).toBe("Accepted");
    expect(statusLabel(undefined)).toBe("Not set");
  });
});
