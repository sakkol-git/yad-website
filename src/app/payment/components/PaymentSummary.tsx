import type { GenericPaymentDetails } from "@/server/services/payment-target.service";
import type { ReactNode } from "react";

interface PaymentSummaryProps {
  paymentDetails: GenericPaymentDetails;
  children?: ReactNode;
}

export function PaymentSummary({ paymentDetails, children }: PaymentSummaryProps) {
  const { name, email, amount, description } = paymentDetails;

  return (
    <div className="w-full min-w-0 lg:w-1/3 mt-8 lg:mt-0">
      <div className="sticky top-24 rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-8 relative overflow-hidden">
        <h2 className="text-2xl font-normal text-on-surface tracking-tight mb-6 relative z-10 border-b border-outline-variant/30 pb-4">
          Payment Summary
        </h2>

        <div className="space-y-4 mb-8 relative z-10 text-sm font-normal text-on-surface-variant leading-relaxed">
          <div className="flex flex-col items-start gap-1">
            <span className="kicker-label">Description</span>
            <span className="font-normal min-w-0 [overflow-wrap:anywhere] text-on-surface text-left">
              {description}
            </span>
          </div>
          <div className="flex flex-col items-start gap-1">
            <span className="kicker-label">Name</span>
            <span className="font-normal min-w-0 [overflow-wrap:anywhere] text-on-surface text-left">
              {name}
            </span>
          </div>
          {email && (
            <div className="flex flex-col items-start gap-1">
              <span className="kicker-label">Email</span>
              <span className="font-normal min-w-0 [overflow-wrap:anywhere] text-on-surface text-left break-all">
                {email}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap justify-between items-end gap-3 mb-8 relative z-10 pt-6 border-t border-outline-variant/30">
          <span className="kicker-label text-on-surface-variant mb-2">Total Amount</span>
          <span className="text-4xl break-all font-semibold text-primary tracking-tighter leading-none">
            ${amount.toFixed(2)}
          </span>
        </div>

        {children && (
          <div className="space-y-4 relative z-10 [&_.material-symbols-outlined]:shrink-0">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
