"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { createSafeAction } from "@/shared/lib/safe-action";
import { UserFacingError } from "../errors";
import { recordAudit } from "../services/audit.service";
import { sendDonationReceipt } from "@/lib/email/donation-receipt";

const reviewSchema = z.object({
  id: z.string().uuid(),
  decision: z.enum(["approve", "reject"]),
});

/** Staff verification of a bank/KHQR transfer the donor reported. */
export const reviewLocalDonationAction = createSafeAction(
  { schema: reviewSchema, role: "admin" },
  async ({ id, decision }, { adminClient, user }) => {
    const status = decision === "approve" ? ("Completed" as const) : ("Failed" as const);
    const { data, error } = await adminClient
      .from("donations")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", id)
      .eq("status", "Processing")
      .select("email, donor_name, amount")
      .maybeSingle();
    if (error) throw error;
    if (!data) throw new UserFacingError("This donation is no longer awaiting verification.");

    await recordAudit(user!.id, decision.toUpperCase(), "donations", id, { status });

    if (decision === "approve" && data.email) {
      await sendDonationReceipt({
        to: data.email,
        donorName: data.donor_name || "Supporter",
        amount: Number(data.amount),
        donationId: id,
      });
    }

    revalidatePath("/admin/donations");
    revalidatePath("/portal/donations");
    return true;
  },
);
