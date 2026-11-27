"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { reviewLocalDonationAction } from "@/server/actions/donation.actions";
import { RowActions } from "@/shared/components/admin/ui/RowActions";
import { ConfirmationDialog } from "@/shared/components/admin/feedback/ConfirmationDialog";
import { formatMoney } from "@/shared/lib/format";
import type { Donation } from "./DonationsTable";

type Decision = "approve" | "reject";

/** Verify or reject a transfer the donor says they made. Both are confirmed first. */
export function DonationRowActions({ donation }: { donation: Donation }) {
  const router = useRouter();
  const [deciding, setDeciding] = useState<Decision | null>(null);
  const [isPending, startTransition] = useTransition();
  const who = donation.donor_name || "Anonymous donor";
  const amount = formatMoney(donation.amount, donation.currency);

  const review = () => {
    if (!deciding) return;
    const decision = deciding;
    startTransition(async () => {
      const result = await reviewLocalDonationAction({ id: donation.id, decision });
      if (!result.success) {
        toast.error(
          result.error || "Couldn't update this donation. Refresh the page and try again.",
        );
        return;
      }
      toast.success(decision === "approve" ? "Transfer verified" : "Transfer rejected");
      setDeciding(null);
      router.refresh();
    });
  };

  return (
    <>
      <RowActions
        name={who}
        disabled={isPending}
        primary={{ label: "Verify", onClick: () => setDeciding("approve") }}
        items={[
          ...(donation.receipt_url
            ? [{ label: "View receipt (new tab)", href: donation.receipt_url, external: true }]
            : []),
          {
            label: "Reject transfer",
            tone: "danger" as const,
            onSelect: () => setDeciding("reject"),
          },
        ]}
      />
      <ConfirmationDialog
        isOpen={!!deciding}
        onClose={() => setDeciding(null)}
        onConfirm={review}
        title={
          deciding === "approve" ? `Verify ${amount} from ${who}?` : `Reject ${amount} from ${who}?`
        }
        description={
          deciding === "approve"
            ? `Only verify after finding reference ${donation.reference_id ?? "(none given)"} on the bank statement. The donation is then marked as completed.`
            : "The donation is marked as failed. Do this when the transfer is not on the bank statement."
        }
        confirmText={deciding === "approve" ? "Verify transfer" : "Reject transfer"}
        pendingText="Saving…"
        isDestructive={deciding === "reject"}
        isLoading={isPending}
      />
    </>
  );
}
