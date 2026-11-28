import type { Metadata } from "next";
import { getPaymentTarget } from "@/server/services/payment-target.service";
import { redirect } from "next/navigation";
import { getLocalPaymentConfig } from "@/lib/payments/local-config";
import { PaymentSelectorClient } from "./PaymentSelectorClient";

export const metadata: Metadata = {
  title: "Secure Payment Options | YAD Cambodia",
  description: "Select your preferred payment method to complete your payment.",
};

interface PaymentPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function PaymentPage({ searchParams }: PaymentPageProps) {
  const resolvedSearchParams = await searchParams;
  const id = resolvedSearchParams.id as string;
  const type = resolvedSearchParams.type as "donation" | "booking";

  if (type === "donation") redirect("/donate");

  if (!id || type !== "booking") {
    redirect("/");
  }

  const res = await getPaymentTarget(id, type);
  if (!res.success) {
    redirect(`/?error=Payment+target+not+found`);
  }

  const paymentDetails = res.data;

  // If already completed/confirmed, redirect directly to success
  if (paymentDetails.status === "Completed" || paymentDetails.status === "Confirmed") {
    redirect(`/payment/success?id=${id}&type=${type}`);
  }

  return (
    <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-32 pb-20">
      <PaymentSelectorClient
        paymentDetails={paymentDetails}
        localPaymentEnabled={getLocalPaymentConfig() !== null}
      />
    </main>
  );
}
