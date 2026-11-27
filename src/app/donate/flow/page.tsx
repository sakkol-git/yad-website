"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/shared/components/ui/Button";
import { ProgressIndicator } from "@/features/Entities/donations/components/ProgressIndicator";
import { createDonationDraftAction } from "@/server/actions/donate.actions";
import { toast } from "sonner";

export default function DonateFlowPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [amount, setAmount] = useState<number | "">(() => {
    const preset = Number(searchParams.get("amount"));
    return Number.isFinite(preset) && preset >= 1 && preset <= 100000 ? preset : "";
  });
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const predefinedAmounts = [25, 50, 100];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || amount <= 0 || !firstName || !lastName || !email || !consent) {
      toast.error("Please fill in all fields and provide consent.");
      return;
    }

    setIsLoading(true);

    try {
      // 1. Create Donation Draft in DB
      const draftRes = await createDonationDraftAction({
        amount: Number(amount),
        firstName,
        lastName,
        email,
      });

      if (!draftRes.success || !draftRes.data) {
        throw new Error(draftRes.error || "Failed to create donation draft");
      }
      // 2. Redirect to intermediate Payment method selector page
      router.push(`/payment?id=${draftRes.data.id}&type=donation`);
    } catch (error) {
      console.error(error);
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again.");
      setIsLoading(false);
    }
  };

  const displayAmount = amount || 0;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12 flex flex-col lg:flex-row gap-gutter"
    >
      <div className="w-full lg:w-2/3">
        <ProgressIndicator currentStep={1} />

        <div className="bg-surface rounded-md border border-outline-variant/30 p-6 md:p-12 relative overflow-hidden">
          <div className="mb-8 border-b border-outline-variant/30 pb-5">
            <h1 className="text-headline-md text-primary">Donation details</h1>
            {process.env.NEXT_PUBLIC_NGO_REGISTRATION_NUMBER && (
              <p className="mt-2 text-sm text-on-surface-variant">
                Registration number: {process.env.NEXT_PUBLIC_NGO_REGISTRATION_NUMBER}
              </p>
            )}
            <Link
              prefetch={false}
              href="/about/financials"
              className="mt-2 inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4"
            >
              Read our financial reports
            </Link>
          </div>

          <form onSubmit={handleSubmit}>
            <h2 className="text-2xl font-light text-on-surface tracking-tight mb-8 border-b border-outline-variant/30 pb-4">
              Select Amount
            </h2>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {predefinedAmounts.map((preset) => (
                <Button
                  key={preset}
                  aria-pressed={amount === preset}
                  type="button"
                  variant={amount === preset ? "primary" : "outline"}
                  onClick={() => setAmount(preset)}
                  size="lg"
                  className={
                    amount === preset
                      ? "rounded-md bg-primary text-white ring-1 ring-primary border-transparent text-lg hover:bg-primary/90 hover:text-white transition-colors"
                      : "rounded-md border border-outline-variant/50 bg-transparent hover:border-primary hover:text-primary text-on-surface text-lg transition-colors"
                  }
                >
                  ${preset}
                </Button>
              ))}
            </div>
            <p id="amount-help" className="mb-2 text-sm text-on-surface-variant">
              Enter an amount from $1 to $100,000 USD.
            </p>
            <div className="mb-8 relative">
              <label htmlFor="customAmount" className="sr-only">
                Custom Amount
              </label>
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-on-surface-variant">
                $
              </span>
              <input
                id="customAmount"
                className="w-full bg-transparent border border-outline-variant/50 rounded-md pl-8 pr-4 py-3 text-lg font-light text-on-surface focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors duration-150"
                placeholder="Custom Amount"
                type="number"
                min="1"
                max="100000"
                step="0.01"
                required
                aria-describedby="amount-help"
                value={amount}
                onChange={(e) => setAmount(e.target.value ? Number(e.target.value) : "")}
              />
            </div>

            <h2 className="text-2xl font-light text-on-surface tracking-tight mb-8 border-b border-outline-variant/30 pb-4 mt-12">
              Your Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label htmlFor="firstName" className="block kicker-label text-on-surface mb-2">
                  First Name <span className="text-primary">*</span>
                </label>
                <input
                  id="firstName"
                  className="w-full bg-transparent border border-outline-variant/50 rounded-md px-4 py-3 text-sm font-light text-on-surface focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors duration-150"
                  placeholder="Jane"
                  required
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block kicker-label text-on-surface mb-2">
                  Last Name <span className="text-primary">*</span>
                </label>
                <input
                  id="lastName"
                  className="w-full bg-transparent border border-outline-variant/50 rounded-md px-4 py-3 text-sm font-light text-on-surface focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors duration-150"
                  placeholder="Doe"
                  required
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="email" className="block kicker-label text-on-surface mb-2">
                  Email Address <span className="text-primary">*</span>
                </label>
                <input
                  id="email"
                  className="w-full bg-transparent border border-outline-variant/50 rounded-md px-4 py-3 text-sm font-light text-on-surface focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors duration-150"
                  placeholder="jane.doe@example.com"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="mb-8 flex items-start gap-3">
              <input
                type="checkbox"
                id="consent"
                required
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 w-5 h-5 rounded-md border-surface-variant text-primary focus:ring-primary"
              />
              <label htmlFor="consent" className="text-sm text-on-surface-variant leading-tight">
                I understand this donation is made to Youth Advancement for Development (YAD)
                Cambodia, a registered Cambodian NGO.
              </label>
            </div>

            <div className="flex justify-end">
              <Button
                type="submit"
                variant="default"
                size="lg"
                className="rounded-md bg-primary text-white hover:bg-primary/90 h-12 uppercase tracking-widest text-xs font-bold transition-colors duration-150 px-8 flex items-center gap-2"
                disabled={isLoading || !consent}
              >
                {isLoading ? "Processing..." : "Proceed to Secure Checkout"}
                {!isLoading && <span className="material-symbols-outlined text-base">lock</span>}
              </Button>
            </div>
          </form>
        </div>
      </div>

      <div className="w-full lg:w-1/3 mt-8 lg:mt-0">
        <div className="sticky top-24 bg-surface rounded-md p-8 border border-outline-variant/30 relative overflow-hidden">
          <h3 className="text-2xl font-light text-on-surface tracking-tight mb-6 relative z-10 border-b border-outline-variant/30 pb-4">
            Summary
          </h3>
          <div className="flex flex-wrap justify-between items-baseline gap-2 relative z-10">
            <span className="text-sm font-light text-on-surface-variant uppercase tracking-widest mb-2">
              Total
            </span>
            <span className="text-headline-md tabular-nums font-light text-primary">
              {displayAmount.toLocaleString("en-US", { style: "currency", currency: "USD" })} USD
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
