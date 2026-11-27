import { NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { createAdminClient } from "@/shared/lib/supabase/admin";
import { sendDonationReceipt } from "@/lib/email/donation-receipt";
import { sendEmail } from "@/lib/email/send";
import NoticeEmail from "@/lib/email/templates/NoticeEmail";
import { notifyStaff } from "@/lib/email/notify";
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
 *
 * `payment_intent.payment_failed` is deliberately ignored: one declined card does
 * not end a checkout, and the donor can try another.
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
      .from("stripe_webhook_events")
      .select("id")
      .eq("id", event.id)
      .maybeSingle();
    if (seen) {
      return NextResponse.json({ received: true, duplicate: true }, { status: 200 });
    }

    await handleEvent(admin, event);

    const { error: ledgerError } = await admin
      .from("stripe_webhook_events")
      .insert({ id: event.id, type: event.type });
    // 23505 = concurrent delivery already recorded it; fine.
    if (ledgerError && ledgerError.code !== "23505") {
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
    case "checkout.session.async_payment_failed": {
      const session = event.data.object as Stripe.Checkout.Session;
      await markDonationFailed(admin, (session.metadata || {}) as PaymentMetadata);
      return;
    }
    case "charge.refunded": {
      await recordRefund(admin, event.data.object as Stripe.Charge);
      return;
    }
    case "charge.dispute.created": {
      const dispute = event.data.object as Stripe.Dispute;
      logger.error("Stripe dispute opened — manual review required", undefined, {
        disputeId: dispute.id,
        charge: typeof dispute.charge === "string" ? dispute.charge : dispute.charge?.id,
        amount: dispute.amount,
      });
      await notifyStaff("Payment dispute opened", [
        `Dispute ${dispute.id}. Respond in the Stripe dashboard before the deadline.`,
      ]);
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
  const customerEmail = session.customer_details?.email;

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
      .update({ status: "Completed", method: "Stripe" })
      .eq("id", referenceId);
    if (updateError) throw updateError;

    // Email failures are logged by the sender and must not trigger a redelivery.
    if (customerEmail) {
      await sendDonationReceipt({
        to: customerEmail,
        donorName: existing.donor_name || session.customer_details?.name || "Supporter",
        amount: paidAmount,
        currency: session.currency || "usd",
        donationId: referenceId,
        projectName,
      });
    }
    return;
  }

  const { data: booking, error } = await admin
    .from("bookings")
    .select("status, amount")
    .eq("id", referenceId)
    .single();
  if (error) throw error;
  if (["Confirmed", "Checked In", "Checked Out"].includes(booking.status)) return;

  if (Number(booking.amount) !== paidAmount) {
    logger.error("Booking amount mismatch — not confirming", undefined, {
      referenceId,
      expected: booking.amount,
      paid: paidAmount,
    });
    return;
  }

  const { error: updateError } = await admin
    .from("bookings")
    .update({ status: "Confirmed", payment_status: "Paid" })
    .eq("id", referenceId);
  if (updateError) throw updateError;

  if (customerEmail) {
    await sendEmail({
      to: customerEmail,
      subject: "Your homestay booking is confirmed — YAD Cambodia",
      template: NoticeEmail,
      props: {
        heading: "Booking confirmed",
        lines: [`We received your payment of USD ${paidAmount.toFixed(2)}.`],
      },
    });
  }
}

async function markDonationFailed(admin: Admin, meta: PaymentMetadata) {
  if (meta.type !== "donation" || !meta.referenceId) return;
  const { error } = await admin
    .from("donations")
    .update({ status: "Failed" })
    .eq("id", meta.referenceId)
    .neq("status", "Completed");
  if (error) throw error;
}

/** Records full and partial refunds. Only a full refund changes the status. */
async function recordRefund(admin: Admin, charge: Stripe.Charge) {
  const meta = (charge.metadata || {}) as PaymentMetadata;
  if (!meta.type || !meta.referenceId) return;
  const refunded_amount = charge.amount_refunded / 100;

  if (meta.type === "donation") {
    const { error } = await admin
      .from("donations")
      .update({ refunded_amount, ...(charge.refunded ? { status: "Refunded" as const } : {}) })
      .eq("id", meta.referenceId);
    if (error) throw error;
  } else {
    const { error } = await admin
      .from("bookings")
      .update({
        refunded_amount,
        ...(charge.refunded
          ? { status: "Cancelled" as const, payment_status: "Refunded" as const }
          : {}),
      })
      .eq("id", meta.referenceId);
    if (error) throw error;
  }

  if (!charge.refunded) {
    await notifyStaff("Partial refund recorded", [
      `${meta.type} ${meta.referenceId}: USD ${refunded_amount.toFixed(2)} refunded.`,
    ]);
  }
}
