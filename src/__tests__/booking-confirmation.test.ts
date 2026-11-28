import { beforeEach, expect, it, vi } from "vitest";
import { approveBookingAction } from "@/server/actions/booking.actions";

const { from, sendEmail, audit } = vi.hoisted(() => ({
  from: vi.fn(),
  sendEmail: vi.fn(),
  audit: vi.fn(),
}));

vi.mock("@/shared/lib/supabase/server", () => ({ createClient: () => ({}) }));
vi.mock("@/shared/lib/supabase/admin", () => ({ createAdminClient: () => ({ from }) }));
vi.mock("@/server/permissions", () => ({ requireAdmin: () => ({ id: "staff" }) }));
vi.mock("@/server/services/audit.service", () => ({ recordAudit: audit }));
vi.mock("@/lib/email/send", () => ({ sendEmail }));
vi.mock("@/lib/email/notify", () => ({ notifyStaff: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

const request = {
  id: "00000000-0000-4000-8000-000000000001",
  roomId: "00000000-0000-4000-8000-000000000002",
};

beforeEach(() => vi.resetAllMocks());

function mockBookings(overlap: boolean) {
  const query = {
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    neq: vi.fn().mockReturnThis(),
    in: vi.fn().mockReturnThis(),
    lt: vi.fn().mockReturnThis(),
    gt: vi.fn().mockReturnThis(),
    update: vi.fn().mockReturnThis(),
    single: () => ({ data: { check_in: "2027-03-02", check_out: "2027-03-05" } }),
    limit: () => ({ data: overlap ? [{ id: "another-stay" }] : [] }),
    maybeSingle: () => ({ data: { email: "guest@example.org" } }),
  };
  from.mockReturnValue(query);
  return query;
}

it("confirms the room directly and emails the dates without a checkout link", async () => {
  const query = mockBookings(false);
  expect((await approveBookingAction(request)).success).toBe(true);
  expect(query.update).toHaveBeenCalledWith({
    room_id: request.roomId,
    status: "Confirmed",
    updated_at: expect.any(String),
  });
  expect(sendEmail).toHaveBeenCalledTimes(1);
  const message = sendEmail.mock.calls[0][0];
  expect(message.to).toBe("guest@example.org");
  expect(message.props.lines).toContain("Dates: 2027-03-02 to 2027-03-05.");
  expect(message.props).not.toHaveProperty("action");
});

it("leaves an overlapping request open without sending a confirmation", async () => {
  const query = mockBookings(true);
  expect((await approveBookingAction(request)).success).toBe(false);
  expect(query.update).not.toHaveBeenCalled();
  expect(sendEmail).not.toHaveBeenCalled();
});
