import type { Metadata } from "next";
import { Kicker } from "@/shared/components/editorial";
import Link from "next/link";
import { ShareDonationLink } from "@/features/Entities/donations/components/ShareDonationLink";
import { Button } from "@/shared/components/ui/Button";
import { stripe } from "@/lib/stripe";
import { getPaymentTarget } from "@/server/services/payment-target.service";

export const metadata: Metadata = {
  title: "Payment Confirmation | YAD Cambodia",
  description: "Your transaction details and verification status.",
};

interface SuccessPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function PaymentSuccessPage({ searchParams }: SuccessPageProps) {
  const resolvedSearchParams = await searchParams;
  const sessionId = resolvedSearchParams.session_id as string;
  const targetId = resolvedSearchParams.id as string;
  const targetType = resolvedSearchParams.type as "donation" | "booking";

  let amount = 0;
  let isValidSession = false;
  let isPending = false;
  let type: "donation" | "booking" = "donation";
  let donorOrGuestName = "";

  if (sessionId) {
    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      if (session && session.payment_status === "paid") {
        isValidSession = true;
        amount = session.amount_total ? session.amount_total / 100 : 0;
        type = (session.metadata?.type as "donation" | "booking") || "donation";

        // Fetch target info using generic metadata
        const refIdFromMetadata = session.metadata?.referenceId;
        if (refIdFromMetadata) {
          const detailRes = await getPaymentTarget(refIdFromMetadata, type);
          if (detailRes.success) {
            donorOrGuestName = detailRes.data.name;
          }
        }
      }
    } catch (err) {
      console.error("Error retrieving Stripe session inside generic success page:", err);
    }
  } else if (targetId && targetType) {
    type = targetType;
    const detailRes = await getPaymentTarget(targetId, type);
    if (detailRes.success) {
      amount = detailRes.data.amount;
      // No name here: this URL carries only a record id, not proof of who is viewing.
      const status = detailRes.data.status;
      isValidSession =
        status === "Completed" ||
        status === "Confirmed" ||
        status === "Processing" ||
        status === "Pending Confirmation";
      isPending = status === "Processing" || status === "Pending Confirmation";
    }
  }

  return (
    <main className="flex-grow flex items-center justify-center p-gutter pt-32 pb-20 relative overflow-hidden min-h-[80vh]">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-primary" />

      <div className="max-w-2xl w-full rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-8 text-center relative z-10">
        <Kicker className="justify-center">Payment status</Kicker>
        {/* Icon */}
        <div className="mb-8 flex justify-center">
          <div
            className={`w-24 h-24 rounded-md border flex items-center justify-center ${
              isPending
                ? "border-primary bg-primary/5"
                : isValidSession
                  ? "border-primary bg-primary/5"
                  : "border-outline-variant bg-surface"
            }`}
          >
            <span
              aria-hidden="true"
              className={`material-symbols-outlined text-5xl ${
                isPending
                  ? "text-primary"
                  : isValidSession
                    ? "text-primary"
                    : "text-on-surface-variant"
              }`}
              style={{ fontVariationSettings: "'FILL' 0" }}
            >
              {isPending ? "pending" : isValidSession ? "check_circle" : "help"}
            </span>
          </div>
        </div>

        {/* Dynamic Headlines & Content based on Workflow Type */}
        {type === "donation" ? (
          <>
            <h1 className="text-4xl sm:text-5xl font-semibold text-primary tracking-tighter leading-[1.1] break-words mb-6">
              {isPending
                ? "Donation Pending Verification"
                : isValidSession
                  ? "Thank You for Your Impact!"
                  : "Payment status unavailable"}
            </h1>
            <p className="text-base text-on-surface-variant font-normal mb-10 leading-relaxed">
              {isPending ? (
                <>
                  We have received your local payment details for a donation of{" "}
                  <strong className="text-primary font-bold">${amount.toFixed(2)}</strong>.
                  <br />
                  <span className="text-sm block mt-4 p-4 bg-surface rounded-md border border-outline-variant/30 text-on-surface-variant">
                    Our finance team will verify the transfer shortly.
                  </span>
                </>
              ) : isValidSession ? (
                <>
                  Thank you
                  {donorOrGuestName && (
                    <>
                      , <strong className="text-on-surface font-bold">{donorOrGuestName}</strong>
                    </>
                  )}
                  ! Your contribution of{" "}
                  <strong className="text-primary font-bold">${amount.toFixed(2)}</strong> will
                  provide safe housing and education support for a student in Cambodia.
                </>
              ) : (
                "We could not verify a payment from this link. If you paid, contact YAD before attempting another payment."
              )}
            </p>
          </>
        ) : (
          /* Booking success layout */
          <>
            <h1 className="text-4xl sm:text-5xl font-semibold text-primary tracking-tighter leading-[1.1] break-words mb-6">
              {isPending
                ? "Booking Payment Pending"
                : isValidSession
                  ? "Booking Payment Successful!"
                  : "Booking status unavailable"}
            </h1>
            <p className="text-base text-on-surface-variant font-normal mb-10 leading-relaxed">
              {isPending ? (
                <>
                  We have received your bank transfer reference details for a booking amount of{" "}
                  <strong className="text-primary font-bold">${amount.toFixed(2)}</strong>.
                  <br />
                  <span className="text-sm block mt-4 p-4 bg-surface rounded-md border border-outline-variant/30 text-on-surface-variant">
                    Your booking status will be updated to "Confirmed" once our team approves the
                    transfer.
                  </span>
                </>
              ) : isValidSession ? (
                <>
                  Thank you
                  {donorOrGuestName && (
                    <>
                      , <strong className="text-on-surface font-bold">{donorOrGuestName}</strong>
                    </>
                  )}
                  ! Your homestay reservation payment of{" "}
                  <strong className="text-primary font-bold">${amount.toFixed(2)}</strong> is
                  complete. Your reservation is now officially confirmed.
                </>
              ) : (
                "We could not verify a booking payment from this link. Contact YAD to check your reservation."
              )}
            </p>
          </>
        )}

        {/* Dynamic Navigation Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            variant="outline"
            size="lg"
            className="rounded-md border-primary text-primary hover:bg-primary hover:text-white kicker-label h-12 transition-colors px-8"
            asChild
          >
            <Link href="/">Back to Homepage</Link>
          </Button>
          {type === "booking" && (
            <Button
              variant="default"
              size="lg"
              className="rounded-md bg-primary text-white hover:bg-primary/90 h-auto min-h-12 whitespace-normal py-3 kicker-label transition-colors duration-150 px-8"
              asChild
            >
              <Link href="/portal/bookings">Go to Bookings Dashboard</Link>
            </Button>
          )}
        </div>

        {type === "donation" && isValidSession && !isPending && <ShareDonationLink />}
      </div>
    </main>
  );
}
