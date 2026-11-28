import { describe, expect, it, vi } from "vitest";
import {
  approveBookingSchema,
  BookingTransitions,
  createGuestInquirySchema,
} from "@/server/validators/booking.schema";
import { UsersService } from "@/server/services/users.service";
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

describe("administrator safeguards", () => {
  const A = "admin-a";
  const B = "admin-b";
  const client = (admins: string[]) => {
    const deleteUser = vi.fn(async () => ({ error: null }));
    const upsert = vi.fn(async () => ({ error: null }));
    const supabase = {
      from: () => ({
        select: () => ({ eq: async () => ({ data: admins.map((user_id) => ({ user_id })) }) }),
        upsert,
      }),
      auth: { admin: { deleteUser } },
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return { supabase: supabase as any, deleteUser, upsert };
  };
  const service = new UsersService();

  it("stops admins removing themselves", async () => {
    const { supabase, deleteUser, upsert } = client([A, B]);
    await expect(service.deleteUser(supabase, A, A)).rejects.toThrow(/your own/);
    await expect(service.updateUserRole(supabase, A, A, "user")).rejects.toThrow(/your own/);
    expect(deleteUser).not.toHaveBeenCalled();
    expect(upsert).not.toHaveBeenCalled();
  });

  it("keeps the last administrator", async () => {
    const { supabase, deleteUser } = client([B]);
    await expect(service.deleteUser(supabase, A, B)).rejects.toThrow(/last administrator/);
    expect(deleteUser).not.toHaveBeenCalled();
  });

  it("allows removing one of several administrators", async () => {
    const { supabase, deleteUser } = client([A, B]);
    await service.deleteUser(supabase, A, B);
    expect(deleteUser).toHaveBeenCalledWith(B);
  });
});

describe("error messages", () => {
  it("shows user-facing messages and hides internal ones", () => {
    expect(toUserMessage(new UserFacingError("Too many"))).toBe("Too many");
    expect(toUserMessage(new Error("relation does not exist"))).not.toContain("relation");
  });
});
