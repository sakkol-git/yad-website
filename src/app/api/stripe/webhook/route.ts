import { NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { createAdminClient } from "@/shared/lib/supabase/admin";
import { sendEmail } from "@/lib/email/send";
import DonationReceiptEmail from "@/lib/email/templates/DonationReceiptEmail";
import { logger } from "@/lib/logger";

/**
 * Stripe Webhook Handler
 *
 * Reliability model:
 *  1. Verify the signature (400 on failure — not from Stripe).
 *  2. Skip events already recorded in `stripe_webhook_events` (idempotency ledger).
 *  3. Run the handler. Handlers are themselves idempotent (guard clauses).
 *  4. On success, record the event id and return 200.
 *  5. On failure, return 500 so Stripe retries with backoff. Because handlers are
 *     idempotent and the ledger is only written after success, retries are safe.
 */

interface PaymentMetadata {
  type?: "donation" | "booking";
  referenceId?: string;
  projectName?: string;
}

type Admin = ReturnType<typeof createAdminClient>;

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  let event: Stripe.Event;
  try {
    if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
      throw new Error("Missing signature or webhook secret");
    }
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown verification error";
    logger.warn("Stripe webhook signature verification failed", { message });
    return new NextResponse("Webhook Error: invalid signature", { status: 400 });
  }

  const admin = createAdminClient();

  try {
    const { data: seen } = await admin
      .from("stripe_webhook_events" as never)
      .select("id")
      .eq("id", event.id)
      .maybeSingle();
    if (seen) {
      return NextResponse.json({ received: true, duplicate: true }, { status: 200 });
    }

    await handleEvent(admin, event);

    const { error: ledgerError } = await admin
      .from("stripe_webhook_events" as never)
      .insert({ id: event.id, type: event.type } as never);
    // 23505 = concurrent delivery already recorded it; fine.
    if (ledgerError && (ledgerError as { code?: string }).code !== "23505") {
      logger.warn("Failed to record Stripe event in ledger", { eventId: event.id });
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (err) {
    logger.error("Stripe webhook processing failed", err, {
      eventId: event.id,
      eventType: event.type,
    });
    // 5xx => Stripe retries. Handlers are idempotent so this is safe.
    return NextResponse.json({ error: "Processing failed" }, { status: 500 });
  }
}

async function handleEvent(admin: Admin, event: Stripe.Event) {
  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      const session = event.data.object as Stripe.Checkout.Session;
      if (session.payment_status !== "paid") return; // async payment still pending
      await markPaid(admin, session);
      return;
    }
    case "checkout.session.expired": {
      const session = event.data.object as Stripe.Checkout.Session;
      await markNotPaid(admin, (session.metadata || {}) as PaymentMetadata, "expired");
      return;
    }
    case "checkout.session.async_payment_failed": {
      const session = event.data.object as Stripe.Checkout.Session;
      await markNotPaid(admin, (session.metadata || {}) as PaymentMetadata, "failed");
      return;
    }
    case "payment_intent.payment_failed": {
      const intent = event.data.object as Stripe.PaymentIntent;
      await markNotPaid(admin, (intent.metadata || {}) as PaymentMetadata, "failed");
      return;
    }
    case "charge.refunded": {
      const charge = event.data.object as Stripe.Charge;
      if (charge.refunded) {
        await markRefunded(admin, (charge.metadata || {}) as PaymentMetadata);
      }
      return;
    }
    case "charge.dispute.created": {
      const dispute = event.data.object as Stripe.Dispute;
      logger.error("Stripe dispute opened — manual review required", undefined, {
        disputeId: dispute.id,
        charge: typeof dispute.charge === "string" ? dispute.charge : dispute.charge?.id,
        amount: dispute.amount,
      });
      return;
    }
    default:
      return;
  }
}

async function markPaid(admin: Admin, session: Stripe.Checkout.Session) {
  const { type, referenceId, projectName } = (session.metadata || {}) as PaymentMetadata;
  if (!type || !referenceId) {
    logger.warn("Checkout session without valid metadata", { sessionId: session.id });
    return;
  }

  const paidAmount = (session.amount_total ?? 0) / 100;

  if (type === "donation") {
    const { data: existing, error } = await admin
      .from("donations")
      .select("status, donor_name, amount")
      .eq("id", referenceId)
      .single();
    if (error) throw error;
    if (existing.status === "Completed") return; // idempotent

    if (Number(existing.amount) !== paidAmount) {
      // Never silently confirm a mismatched payment.
      logger.error("Donation amount mismatch — not marking completed", undefined, {
        referenceId,
        expected: existing.amount,
        paid: paidAmount,
      });
      return;
    }

    const { error: updateError } = await admin
      .from("donations")
      .update({ status: "Completed", method: "Stripe" } as never)
      .eq("id", referenceId);
    if (updateError) throw updateError;

    const customerEmail = session.customer_details?.email;
    if (customerEmail) {
      // A failed email must not make Stripe re-deliver a payment already recorded.
      try {
        await sendEmail({
          to: customerEmail,
          subject: "Your donation receipt — YAD Cambodia",
          template: DonationReceiptEmail,
          props: {
            donorName: existing.donor_name || session.customer_details?.name || "Supporter",
            amount: paidAmount,
            currency: session.currency || "usd",
            donationId: referenceId,
            date: new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            }),
            projectName: projectName || "YAD Cambodia General Fund",
            orgName: "Youth Advancement for Development (YAD) Cambodia",
          },
        });
      } catch (emailError) {
        logger.error("Donation receipt email failed", emailError, { referenceId });
      }
    }
    return;
  }

  // booking
  const { data: booking, error } = await admin
    .from("bookings")
    .select("status, amount")
    .eq("id", referenceId)
    .single();
  if (error) throw error;
  const row = booking as unknown as { status: string; amount: number | null };
  if (["Confirmed", "Checked In", "Checked Out"].includes(row.status)) return;

  if (Number(row.amount) !== paidAmount) {
    logger.error("Booking amount mismatch — not confirming", undefined, {
      referenceId,
      expected: row.amount,
      paid: paidAmount,
    });
    return;
  }

  const { error: updateError } = await admin
    .from("bookings")
    .update({ status: "Confirmed" } as never)
    .eq("id", referenceId);
  if (updateError) throw updateError;
}

async function markNotPaid(admin: Admin, meta: PaymentMetadata, reason: "expired" | "failed") {
  if (!meta.type || !meta.referenceId) return;
  // Only a payment failure is terminal; an expired session can simply be retried.
  if (reason !== "failed") return;

  if (meta.type === "donation") {
    const { error } = await admin
      .from("donations")
      .update({ status: "Failed" })
      .eq("id", meta.referenceId)
      .neq("status", "Completed");
    if (error) throw error;
  }
}

async function markRefunded(admin: Admin, meta: PaymentMetadata) {
  if (!meta.type || !meta.referenceId) return;

  if (meta.type === "donation") {
    const { error } = await admin
      .from("donations")
      .update({ status: "Refunded" })
      .eq("id", meta.referenceId);
    if (error) throw error;
  } else {
    const { error } = await admin
      .from("bookings")
      .update({ status: "Cancelled" } as never)
      .eq("id", meta.referenceId);
    if (error) throw error;
  }
}
