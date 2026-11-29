"use client";

import { useState } from "react";
import { CalmHeading } from "@/shared/components/editorial";
import { useRouter } from "next/navigation";
import { ProgressIndicator } from "@/features/Entities/donations/components/ProgressIndicator";
import { PaymentSummary } from "./components/PaymentSummary";
import { Button } from "@/shared/components/ui/Button";
import type { GenericPaymentDetails } from "@/server/services/payment-target.service";

interface PaymentSelectorClientProps {
  paymentDetails: GenericPaymentDetails;
  localPaymentEnabled: boolean;
}

export function PaymentSelectorClient({
  paymentDetails,
  localPaymentEnabled,
}: PaymentSelectorClientProps) {
  const router = useRouter();
  const [selectedMethod, setSelectedMethod] = useState<"card" | "local">("card");

  const { id, type } = paymentDetails;

  const handleProceedStripe = () => {
    router.push(`/payment/stripe?id=${id}&type=${type}`);
  };

  const handleProceedLocal = () => {
    router.push(`/payment/local?id=${id}&type=${type}`);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-gutter">
      {/* Main Payment Section */}
      <div className="w-full min-w-0 lg:w-2/3">
        <ProgressIndicator currentStep={2} />

        <div className="rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-8 relative overflow-hidden">
          <CalmHeading kicker="Payment" title="Choose Payment Method" className="mb-6" />

          {/* Payment Method Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {/* Card Option (International) */}
            <button
              onClick={() => setSelectedMethod("card")}
              aria-pressed={selectedMethod === "card"}
              className={`flex flex-col items-start text-left p-6 rounded-md border focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary transition-colors duration-150 cursor-pointer ${
                selectedMethod === "card"
                  ? "border-primary bg-primary text-white"
                  : "border-outline-variant/50 bg-transparent hover:border-primary hover:text-primary"
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span
                  aria-hidden="true"
                  className={`material-symbols-outlined text-2xl ${selectedMethod === "card" ? "text-white" : "text-primary"}`}
                >
                  credit_card
                </span>
                <span
                  className={`kicker-label ${selectedMethod === "card" ? "text-white" : "text-on-surface"}`}
                >
                  International Card
                </span>
              </div>
              <p
                className={`text-sm font-normal mb-4 flex-grow ${selectedMethod === "card" ? "text-white/80" : "text-on-surface-variant"}`}
              >
                Pay securely using Credit/Debit card (Visa, Mastercard, etc.), Google Pay, or Apple
                Pay.
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                <span
                  className={`text-[9px] uppercase tracking-widest font-bold px-2 py-1 rounded-md border ${selectedMethod === "card" ? "border-white/30 text-white" : "border-outline-variant/50 text-on-surface-variant"}`}
                >
                  VISA
                </span>
                <span
                  className={`text-[9px] uppercase tracking-widest font-bold px-2 py-1 rounded-md border ${selectedMethod === "card" ? "border-white/30 text-white" : "border-outline-variant/50 text-on-surface-variant"}`}
                >
                  MC
                </span>
                <span
                  className={`text-[9px] uppercase tracking-widest font-bold px-2 py-1 rounded-md border ${selectedMethod === "card" ? "border-white/30 text-white" : "border-outline-variant/50 text-on-surface-variant"}`}
                >
                  G-Pay
                </span>
                <span
                  className={`text-[9px] uppercase tracking-widest font-bold px-2 py-1 rounded-md border ${selectedMethod === "card" ? "border-white/30 text-white" : "border-outline-variant/50 text-on-surface-variant"}`}
                >
                  Apple
                </span>
              </div>
            </button>

            {/* Local Bank Transfer Option */}
            {localPaymentEnabled && (
              <button
                onClick={() => setSelectedMethod("local")}
                aria-pressed={selectedMethod === "local"}
                className={`flex flex-col items-start text-left p-6 rounded-md border focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary transition-colors duration-150 cursor-pointer ${
                  selectedMethod === "local"
                    ? "border-primary bg-primary text-white"
                    : "border-outline-variant/50 bg-transparent hover:border-primary hover:text-primary"
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span
                    aria-hidden="true"
                    className={`material-symbols-outlined text-2xl ${selectedMethod === "local" ? "text-white" : "text-primary"}`}
                  >
                    qr_code_scanner
                  </span>
                  <span
                    className={`kicker-label ${selectedMethod === "local" ? "text-white" : "text-on-surface"}`}
                  >
                    Bakong KHQR & Local Bank
                  </span>
                </div>
                <p
                  className={`text-sm font-normal mb-4 flex-grow ${selectedMethod === "local" ? "text-white/80" : "text-on-surface-variant"}`}
                >
                  Pay via Cambodian banks (ABA, Wing, ACLEDA, etc.) by scanning the KHQR code or
                  performing a bank transfer.
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  <span
                    className={`text-[9px] uppercase tracking-widest font-bold px-2 py-1 rounded-md border ${selectedMethod === "local" ? "border-white/30 text-white" : "border-outline-variant/50 text-on-surface-variant"}`}
                  >
                    KHQR
                  </span>
                  <span
                    className={`text-[9px] uppercase tracking-widest font-bold px-2 py-1 rounded-md border ${selectedMethod === "local" ? "border-white/30 text-white" : "border-outline-variant/50 text-on-surface-variant"}`}
                  >
                    ABA
                  </span>
                  <span
                    className={`text-[9px] uppercase tracking-widest font-bold px-2 py-1 rounded-md border ${selectedMethod === "local" ? "border-white/30 text-white" : "border-outline-variant/50 text-on-surface-variant"}`}
                  >
                    Bakong
                  </span>
                </div>
              </button>
            )}
          </div>

          {/* Action description panels */}
          {selectedMethod === "card" ? (
            <div className="space-y-6 p-8 bg-surface border border-outline-variant/30 rounded-md text-center mt-8">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-4xl text-primary mb-2"
              >
                credit_card
              </span>
              <h2 className="text-xl font-normal text-on-surface tracking-tight">
                Proceed to Secure Card Payment
              </h2>
              <p className="text-sm font-normal text-on-surface-variant max-w-md mx-auto leading-relaxed">
                You will be redirected to our dedicated card checkout page where you can pay
                securely using Visa, Mastercard, Google Pay, or Apple Pay.
              </p>
              <div className="pt-4">
                <Button
                  onClick={handleProceedStripe}
                  variant="default"
                  size="lg"
                  className="rounded-md bg-primary text-white hover:bg-primary/90 h-auto min-h-12 whitespace-normal py-3 kicker-label px-8 flex items-center gap-2 transition-colors duration-150 mx-auto"
                >
                  Continue to Card Payment
                  <span aria-hidden="true" className="material-symbols-outlined text-base">
                    arrow_forward
                  </span>
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6 p-8 bg-surface border border-outline-variant/30 rounded-md text-center mt-8">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-4xl text-primary mb-2"
              >
                account_balance
              </span>
              <h2 className="text-xl font-normal text-on-surface tracking-tight">
                Proceed to Cambodian Local Payment
              </h2>
              <p className="text-sm font-normal text-on-surface-variant max-w-md mx-auto leading-relaxed">
                You will be presented with our official local payment details, and be able to input
                your bank transfer reference ID to verify your payment.
              </p>
              <div className="pt-4">
                <Button
                  onClick={handleProceedLocal}
                  variant="default"
                  size="lg"
                  className="rounded-md bg-primary text-white hover:bg-primary/90 h-auto min-h-12 whitespace-normal py-3 kicker-label px-8 flex items-center gap-2 transition-colors duration-150 mx-auto"
                >
                  Continue to Local Payment
                  <span aria-hidden="true" className="material-symbols-outlined text-base">
                    arrow_forward
                  </span>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Side summary column */}
      <PaymentSummary paymentDetails={paymentDetails}>
        <div className="flex items-start gap-4">
          <span aria-hidden="true" className="material-symbols-outlined text-xl text-primary">
            verified_user
          </span>
          <div>
            <p className="kicker-label text-on-surface mb-1">Secure & Trusted</p>
            <p className="text-xs font-normal text-on-surface-variant leading-relaxed">
              We use state-of-the-art encryption to keep your transaction details fully secure.
            </p>
          </div>
        </div>
      </PaymentSummary>
    </div>
  );
}
