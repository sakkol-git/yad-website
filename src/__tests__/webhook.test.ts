import { beforeEach, describe, expect, it, vi } from "vitest";

const constructEvent = vi.fn();
const from = vi.fn();

vi.mock("@/lib/stripe", () => ({ stripe: { webhooks: { constructEvent } } }));
vi.mock("@/shared/lib/supabase/admin", () => ({ createAdminClient: () => ({ from }) }));
vi.mock("@/lib/email/send", () => ({ sendEmail: vi.fn() }));
vi.mock("@/lib/email/templates/DonationReceiptEmail", () => ({ default: () => null }));
vi.mock("@/lib/logger", () => ({ logger: { warn: vi.fn(), error: vi.fn(), info: vi.fn() } }));

const req = (sig: string | null) =>
  new Request("http://x/api/stripe/webhook", {
    method: "POST",
    body: "{}",
    headers: sig ? { "stripe-signature": sig } : {},
  });

describe("stripe webhook", () => {
  beforeEach(() => {
    vi.resetModules();
    constructEvent.mockReset();
    from.mockReset();
    process.env.STRIPE_WEBHOOK_SECRET = "whsec_test";
  });

  it("rejects a request without a signature (400)", async () => {
    const { POST } = await import("@/app/api/stripe/webhook/route");
    expect((await POST(req(null))).status).toBe(400);
  });

  it("rejects an invalid signature (400)", async () => {
    constructEvent.mockImplementation(() => {
      throw new Error("bad sig");
    });
    const { POST } = await import("@/app/api/stripe/webhook/route");
    expect((await POST(req("t=1,v1=bad"))).status).toBe(400);
  });

  it("acknowledges an already-processed event without re-running handlers", async () => {
    constructEvent.mockReturnValue({ id: "evt_1", type: "checkout.session.completed", data: {} });
    from.mockReturnValue({
      select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: { id: "evt_1" } }) }) }),
    });
    const { POST } = await import("@/app/api/stripe/webhook/route");
    const res = await POST(req("t=1,v1=ok"));
    expect(res.status).toBe(200);
    expect((await res.json()).duplicate).toBe(true);
  });

  it("returns 500 so Stripe retries when processing fails", async () => {
    constructEvent.mockReturnValue({
      id: "evt_2",
      type: "checkout.session.completed",
      data: {
        object: { payment_status: "paid", metadata: { type: "donation", referenceId: "d1" } },
      },
    });
    from.mockImplementation((table: string) => {
      if (table === "stripe_webhook_events") {
        return { select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: null }) }) }) };
      }
      return {
        select: () => ({
          eq: () => ({ single: async () => ({ data: null, error: new Error("db down") }) }),
        }),
      };
    });
    const { POST } = await import("@/app/api/stripe/webhook/route");
    expect((await POST(req("t=1,v1=ok"))).status).toBe(500);
  });
});
