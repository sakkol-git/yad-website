"use server";

import { createHash } from "node:crypto";
import { z } from "zod";
import { stripe } from "@/lib/stripe";
import { createAdminClient } from "@/shared/lib/supabase/admin";
import { logger } from "@/lib/logger";

const inputSchema = z.object({
  type: z.enum(["donation", "booking"]),
  referenceId: z.string().uuid(),
  metadata: z.record(z.string(), z.string()).optional(),
});

type CreateCheckoutSessionInput = z.input<typeof inputSchema>;

const PAYABLE_DONATION_STATUSES = ["Draft", "Pending Payment", "Processing", "Failed"];
// "Pending Confirmation" means a transfer is being verified: paying again would double charge.
const PAYABLE_BOOKING_STATUSES = ["Reserved", "Payment Pending"];

function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  if (!url) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("NEXT_PUBLIC_SITE_URL is not configured");
    }
    return "http://localhost:3000";
  }
  return url.replace(/\/+$/, "");
}

/**
 * Creates an embedded Stripe Checkout session.
 * The payable amount and currency are always derived from the database record,
 * never from client input, so a caller cannot underpay.
 */
export async function createStripeEmbeddedSession(rawInput: CreateCheckoutSessionInput) {
  try {
    const parsed = inputSchema.safeParse(rawInput);
    if (!parsed.success) {
      return { error: "Invalid payment request." };
    }
    const { type, referenceId, metadata } = parsed.data;

    const admin = createAdminClient();
    let amount: number;
    let projectName: string | undefined;
    let customerEmail: string | undefined;

    if (type === "donation") {
      const { data: donation } = await admin
        .from("donations")
        .select("amount, status, email")
        .eq("id", referenceId)
        .single();
      if (!donation) return { error: "Donation not found." };
      if (!PAYABLE_DONATION_STATUSES.includes(donation.status)) {
        return { error: "This donation can no longer be paid." };
      }
      amount = Number(donation.amount);
      projectName = metadata?.projectName?.slice(0, 200);
      customerEmail = donation.email || undefined;
    } else {
      const { data: booking } = await admin
        .from("bookings")
        .select("amount, status")
        .eq("id", referenceId)
        .single();
      if (!booking) return { error: "Booking not found." };
      if (!PAYABLE_BOOKING_STATUSES.includes(booking.status)) {
        return { error: "This booking can no longer be paid." };
      }
      amount = Number(booking.amount);
    }

    if (!Number.isFinite(amount) || amount < 1 || amount > 100_000) {
      return { error: "Invalid payment amount." };
    }

    const origin = getSiteUrl();
    const sessionMetadata: Record<string, string> = { type, referenceId };
    if (projectName) sessionMetadata.projectName = projectName;

    const session = await stripe.checkout.sessions.create(
      {
        ui_mode: "embedded_page",
        mode: "payment",
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: type === "donation" ? "Donation to YAD Cambodia" : "Booking Payment",
                description: `Payment for ${type} #${referenceId.substring(0, 8)}`,
              },
              unit_amount: Math.round(amount * 100),
            },
            quantity: 1,
          },
        ],
        return_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
        metadata: sessionMetadata,
        payment_intent_data: { metadata: sessionMetadata },
        ...(customerEmail ? { customer_email: customerEmail } : {}),
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } as any,
      // Identical requests within ten minutes reuse one session (no duplicates on
      // double clicks). Every parameter is in the key: Stripe rejects a reused key
      // whose parameters differ.
      {
        idempotencyKey: `checkout:${createHash("sha256")
          .update(JSON.stringify([sessionMetadata, amount, customerEmail ?? "", origin]))
          .digest("hex")}:${Math.floor(Date.now() / 600000)}`,
      },
    );

    return { clientSecret: session.client_secret };
  } catch (error) {
    logger.error("Error creating Stripe embedded session", error);
    return { error: "We couldn't start the payment. Please try again." };
  }
}
