"use server";

import { createSafeAction } from "@/shared/lib/safe-action";
import { UserFacingError } from "../errors";
import { createDonationDraftSchema } from "../validators/donate.schema";

export const createDonationDraftAction = createSafeAction(
  {
    schema: createDonationDraftSchema,
    role: "public",
    rateLimit: { key: "donate", limit: 10, window: "10m" },
  },
  async ({ amount, firstName, lastName, email }, { adminClient, user }) => {
    const { data, error } = await adminClient
      .from("donations")
      .insert({
        // Links the gift to the signed-in donor so it appears in their portal.
        donor_id: user?.id ?? null,
        donor_name: `${firstName} ${lastName}`.trim(),
        email,
        amount,
        donation_type: "One-Time",
        is_anonymous: false,
        status: "Draft",
      })
      .select("id")
      .single();

    if (error) throw new UserFacingError("We couldn't start your donation. Please try again.");
    // Only the id is returned: it is all the browser needs to continue.
    return { id: data.id };
  },
);
