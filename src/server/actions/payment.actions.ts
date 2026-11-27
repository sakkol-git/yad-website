"use server";

import { z } from "zod";
import { headers } from "next/headers";
import { createAdminClient } from "@/shared/lib/supabase/admin";
import { getClientIp, rateLimitByIP } from "@/lib/rateLimit";
import { getLocalPaymentConfig } from "@/lib/payments/local-config";
import { logger } from "@/lib/logger";
import { notifyStaff } from "@/lib/email/notify";

const localPaymentSchema = z.object({
  id: z.string().uuid(),
  type: z.enum(["donation", "booking"]),
  referenceId: z
    .string()
    .trim()
    .min(4)
    .max(64)
    .regex(/^[A-Za-z0-9 ._/#-]+$/),
  method: z.enum(["khqr", "bank_transfer"]),
});

// A reference may only be submitted for a record still awaiting payment, so a
// settled, refunded or cancelled record can never be moved backwards.
const DONATION_AWAITING_PAYMENT = ["Draft", "Pending Payment", "Failed"] as const;
const BOOKING_AWAITING_PAYMENT = ["Reserved", "Payment Pending"] as const;

const NOT_ACCEPTED = "This payment can no longer be submitted. Please contact us if you have paid.";

/**
 * Records a donor's bank/KHQR transaction reference for staff to verify.
 * Public by design (guests pay without an account), hence the strict validation,
 * rate limit and status guard.
 */
export async function submitGenericLocalPaymentAction(
  id: string,
  type: "donation" | "booking",
  referenceId: string,
  method: "khqr" | "bank_transfer",
): Promise<{ success: true } | { success: false; error: string }> {
  try {
    const ip = getClientIp(await headers());
    const { success: allowed } = await rateLimitByIP(`local-payment:${ip}`, 5, "10m");
    if (!allowed) {
      return { success: false, error: "Too many attempts. Please try again later." };
    }

    const parsed = localPaymentSchema.safeParse({ id, type, referenceId, method });
    if (!parsed.success) {
      return { success: false, error: "Please check the transaction reference and try again." };
    }
    const input = parsed.data;

    const config = getLocalPaymentConfig();
    if (!(input.method === "khqr" ? config?.khqr : config?.bank)) {
      return { success: false, error: "This payment method is not available." };
    }

    const admin = createAdminClient();
    const { data, error } =
      input.type === "donation"
        ? await admin
            .from("donations")
            .update({
              status: "Processing",
              method: input.method,
              reference_id: input.referenceId,
              updated_at: new Date().toISOString(),
            })
            .eq("id", input.id)
            .in("status", [...DONATION_AWAITING_PAYMENT])
            .select("id")
            .maybeSingle()
        : await admin
            .from("bookings")
            .update({
              status: "Pending Confirmation",
              payment_status: "Pending",
              reference_id: input.referenceId,
              updated_at: new Date().toISOString(),
            })
            .eq("id", input.id)
            .in("status", [...BOOKING_AWAITING_PAYMENT])
            .select("id")
            .maybeSingle();

    if (error) throw error;
    if (!data) return { success: false, error: NOT_ACCEPTED };

    await notifyStaff("Transfer awaiting verification", [
      `A ${input.type} payment was reported by ${input.method}.`,
      `Check it under Admin > ${input.type === "donation" ? "Donations" : "Bookings"}.`,
    ]);
    return { success: true };
  } catch (error) {
    logger.error("Failed to submit local payment", error, { type });
    return { success: false, error: "We couldn't submit your payment details. Please try again." };
  }
}
