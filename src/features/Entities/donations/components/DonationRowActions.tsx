"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { reviewLocalDonationAction } from "@/server/actions/donation.actions";
import { Button } from "@/shared/components/ui/Button";

/** Approve or reject a transfer the donor says they made. */
export function DonationRowActions({ id, reference }: { id: string; reference?: string | null }) {
  const [isPending, startTransition] = useTransition();

  const review = (decision: "approve" | "reject") => {
    const question =
      decision === "approve"
        ? `Have you found transaction "${reference ?? ""}" in the bank statement?`
        : "Reject this transfer and mark the donation as failed?";
    if (!confirm(question)) return;
    startTransition(async () => {
      const result = await reviewLocalDonationAction({ id, decision });
      if (result.success) toast.success(decision === "approve" ? "Donation verified" : "Rejected");
      else toast.error(result.error);
    });
  };

  return (
    <>
      <Button size="sm" disabled={isPending} onClick={() => review("approve")}>
        Verify
      </Button>
      <Button size="sm" variant="outline" disabled={isPending} onClick={() => review("reject")}>
        Reject
      </Button>
    </>
  );
}
