import type { Metadata } from "next";
import { getPaymentTarget } from "@/server/services/payment-target.service";
import { redirect } from "next/navigation";
import { StripePaymentClient } from "./StripePaymentClient";

export const metadata: Metadata = {
  title: "Secure Card Payment | YAD Cambodia",
  description: "Complete your payment securely via international credit or debit card.",
};

interface StripePaymentPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function StripePaymentPage({ searchParams }: StripePaymentPageProps) {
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

  // If already completed, redirect directly to success
  if (paymentDetails.status === "Completed" || paymentDetails.status === "Confirmed") {
    redirect(`/payment/success?id=${id}&type=${type}`);
  }

  return (
    <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-32 pb-20">
      <StripePaymentClient paymentDetails={paymentDetails} />
    </main>
  );
}
