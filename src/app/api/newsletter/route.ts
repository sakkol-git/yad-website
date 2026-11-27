import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { z } from "zod";
import { getClientIp, rateLimitByIP } from "@/lib/rateLimit";
import { createAdminClient } from "@/shared/lib/supabase/admin";
import { sendEmail } from "@/lib/email/send";
import NoticeEmail from "@/lib/email/templates/NoticeEmail";
import { getSiteUrl } from "@/lib/site-url";
import { logger } from "@/lib/logger";
import { honeypotField } from "@/server/validators/honeypot";

const newsletterSchema = z.object({
  email: z.string().email("A valid email address is required.").max(254),
  website: honeypotField,
});

// The same answer for new, pending and existing addresses: it reveals nothing.
const CHECK_YOUR_EMAIL = "Check your email to confirm your subscription.";

export async function POST(req: Request) {
  try {
    // Rate limit: max 3 per IP per hour
    const ip = getClientIp(await headers());
    const { success: rateLimitOk } = await rateLimitByIP(`newsletter:${ip}`, 3, "1h");
    if (!rateLimitOk) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 },
      );
    }

    const parsed = newsletterSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Valid email address is required." }, { status: 400 });
    }
    const email = parsed.data.email.toLowerCase();

    const admin = createAdminClient();
    // Creates the pending row; an existing one is left untouched.
    const { error } = await admin
      .from("newsletter_subscribers")
      .upsert({ email }, { onConflict: "email", ignoreDuplicates: true });
    if (error) throw error;

    const { data: subscriber, error: readError } = await admin
      .from("newsletter_subscribers")
      .select("token, confirmed_at")
      .eq("email", email)
      .single();
    if (readError) throw readError;

    if (!subscriber.confirmed_at) {
      await sendEmail({
        to: email,
        subject: "Confirm your YAD Cambodia newsletter subscription",
        template: NoticeEmail,
        props: {
          heading: "Please confirm your subscription",
          lines: ["If you did not ask for this, ignore this email and nothing will be sent."],
          action: {
            label: "Confirm subscription",
            url: `${getSiteUrl()}/newsletter?token=${subscriber.token}&action=confirm`,
          },
        },
      });
    }

    return NextResponse.json({ success: true, message: CHECK_YOUR_EMAIL }, { status: 200 });
  } catch (error) {
    logger.error("Newsletter signup failed", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
