import { beforeEach, describe, expect, it, vi } from "vitest";
import { getLocalPaymentConfig } from "@/lib/payments/local-config";
import { maskEmail, maskName } from "@/lib/payments/mask";

const from = vi.fn();
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
vi.mock("@/shared/lib/supabase/admin", () => ({ createAdminClient: () => ({ from }) }));
vi.mock("@/lib/logger", () => ({ logger: { warn: vi.fn(), error: vi.fn(), info: vi.fn() } }));

const ID = "11111111-1111-4111-8111-111111111111";

function mockUpdate(row: unknown) {
  const filter = vi.fn(() => ({ select: () => ({ maybeSingle: async () => ({ data: row }) }) }));
  const update = vi.fn(() => ({ eq: () => ({ in: filter }) }));
  from.mockReturnValue({ update });
  return { update, filter };
}

describe("local payment config", () => {
  it("is disabled when nothing real is configured", () => {
    expect(getLocalPaymentConfig({})).toBeNull();
    expect(getLocalPaymentConfig({ LOCAL_PAYMENT_ACCOUNT_NAME: "YAD" })).toBeNull();
  });

  it("offers only configured methods and rejects external QR images", () => {
    const config = getLocalPaymentConfig({
      LOCAL_PAYMENT_ACCOUNT_NAME: "YAD",
      LOCAL_PAYMENT_BANK_NAME: "Bank",
      LOCAL_PAYMENT_ACCOUNT_NUMBER: "123",
      LOCAL_PAYMENT_KHQR_IMAGE: "https://evil.com/qr.png",
    });
    expect(config?.bank?.accountNumber).toBe("123");
    expect(config?.khqr).toBeNull();
  });
});

describe("masking", () => {
  it("hides surnames and email local parts", () => {
    expect(maskName("Jane Mary Doe")).toBe("Jane D.");
    expect(maskEmail("jane.doe@example.com")).toBe("j***@example.com");
    expect(maskEmail(null)).toBe("");
  });
});

describe("submitGenericLocalPaymentAction", () => {
  beforeEach(() => {
    vi.resetModules();
    from.mockReset();
    vi.stubEnv("LOCAL_PAYMENT_ACCOUNT_NAME", "YAD");
    vi.stubEnv("LOCAL_PAYMENT_BANK_NAME", "Bank");
    vi.stubEnv("LOCAL_PAYMENT_ACCOUNT_NUMBER", "123");
    vi.stubEnv("LOCAL_PAYMENT_KHQR_IMAGE", "");
  });

  const load = async () =>
    (await import("@/server/actions/payment.actions")).submitGenericLocalPaymentAction;

  it("rejects bad input without touching the database", async () => {
    const submit = await load();
    expect((await submit("nope", "donation", "REF123", "bank_transfer")).success).toBe(false);
    expect((await submit(ID, "donation", "<script>", "bank_transfer")).success).toBe(false);
    expect(from).not.toHaveBeenCalled();
  });

  it("rejects a method that is not configured", async () => {
    const submit = await load();
    expect((await submit(ID, "donation", "REF123", "khqr")).success).toBe(false);
    expect(from).not.toHaveBeenCalled();
  });

  it("only updates records still awaiting payment", async () => {
    const { filter } = mockUpdate(null);
    const submit = await load();
    expect((await submit(ID, "donation", "REF123", "bank_transfer")).success).toBe(false);
    expect(filter).toHaveBeenCalledWith("status", ["Draft", "Pending Payment", "Failed"]);
  });

  it("accepts a valid submission and returns no record data", async () => {
    mockUpdate({ id: ID });
    const submit = await load();
    expect(await submit(ID, "donation", "REF123", "bank_transfer")).toEqual({ success: true });
  });
});
