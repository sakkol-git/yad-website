"use client";

import { CalmHeading } from "@/shared/components/editorial";
import { useRouter } from "next/navigation";
import { ProgressIndicator } from "@/features/Entities/donations/components/ProgressIndicator";
import { StripeEmbeddedCheckout } from "@/features/Entities/donations/components/StripeEmbeddedCheckout";
import type { GenericPaymentDetails } from "@/server/services/payment-target.service";
import { PaymentSummary } from "../components/PaymentSummary";

interface StripePaymentClientProps {
  paymentDetails: GenericPaymentDetails;
}

export function StripePaymentClient({ paymentDetails }: StripePaymentClientProps) {
  const router = useRouter();

  const { id, type } = paymentDetails;

  return (
    <div className="flex flex-col lg:flex-row gap-gutter">
      {/* Main Checkout Section */}
      <div className="w-full min-w-0 lg:w-2/3">
        <ProgressIndicator currentStep={2} />

        <div className="rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-8 relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant/30 pb-4 mb-8">
            <CalmHeading kicker="Payment" title="International Card Payment" className="mb-6" />
            <button
              onClick={() => router.back()}
              className="flex items-center gap-1 text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors cursor-pointer rounded-control focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-lg">
                arrow_back
              </span>
              Back to options
            </button>
          </div>

          <div className="space-y-8">
            <p className="text-sm font-normal text-on-surface-variant leading-relaxed">
              Please enter your credit or debit card details below. All transaction information is
              securely encrypted and processed by Stripe.
            </p>

            <StripeEmbeddedCheckout id={id} type={type} />
          </div>
        </div>
      </div>

      {/* Side summary column */}
      <PaymentSummary paymentDetails={paymentDetails}>
        <div className="flex items-start gap-4">
          <span aria-hidden="true" className="material-symbols-outlined text-xl text-primary">
            verified_user
          </span>
          <div>
            <p className="kicker-label text-on-surface mb-1">Stripe Secure</p>
            <p className="text-xs font-normal text-on-surface-variant leading-relaxed mt-0.5">
              Your payment is processed by Stripe, meeting PCI-DSS Level 1 compliance standards.
            </p>
          </div>
        </div>
      </PaymentSummary>
    </div>
  );
}
