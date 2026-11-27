"use server";

import { z } from "zod";
import { createSafeAction } from "@/shared/lib/safe-action";
import { UserFacingError } from "../errors";
import { sendEmail } from "@/lib/email/send";
import NewsletterWelcomeEmail from "@/lib/email/templates/NewsletterWelcomeEmail";
import { getSiteUrl } from "@/lib/site-url";

const schema = z.object({
  token: z.string().uuid("This link is not valid."),
  intent: z.enum(["confirm", "unsubscribe"]),
});

/** Reached from a button, not the link itself, so mail scanners can't trigger it. */
export const manageSubscriptionAction = createSafeAction(
  {
    schema,
    role: "public",
    rateLimit: { key: "newsletter-manage", limit: 20, window: "1h" },
  },
  async ({ token, intent }, { adminClient }) => {
    if (intent === "unsubscribe") {
      const { error } = await adminClient
        .from("newsletter_subscribers")
        .delete()
        .eq("token", token);
      if (error) throw error;
      return "unsubscribed" as const;
    }

    const { data: subscriber, error } = await adminClient
      .from("newsletter_subscribers")
      .select("email, confirmed_at")
      .eq("token", token)
      .maybeSingle();
    if (error) throw error;
    if (!subscriber) throw new UserFacingError("This link has expired. Please subscribe again.");
    if (subscriber.confirmed_at) return "confirmed" as const;

    const { error: updateError } = await adminClient
      .from("newsletter_subscribers")
      .update({ confirmed_at: new Date().toISOString() })
      .eq("token", token);
    if (updateError) throw updateError;

    await sendEmail({
      to: subscriber.email,
      subject: "Welcome to YAD Cambodia updates",
      template: NewsletterWelcomeEmail,
      props: {
        email: subscriber.email,
        unsubscribeUrl: `${getSiteUrl()}/newsletter?token=${token}&action=unsubscribe`,
      },
    });
    return "confirmed" as const;
  },
);
