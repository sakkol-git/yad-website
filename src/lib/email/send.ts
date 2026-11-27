import * as React from "react";
import { resend } from "./client";
import { logger } from "@/lib/logger";

export interface SendEmailOptions<T> {
  to: string;
  subject: string;
  template: React.ComponentType<T>;
  props: T;
}

const DEFAULT_FROM = "YAD Cambodia <noreply@yadcambodia.org>";

/**
 * Sends one transactional email. Never throws, so a mail outage can't undo the
 * action that triggered it; every failure is logged (and reported to Sentry).
 */
export async function sendEmail<T>({
  to,
  subject,
  template: Template,
  props,
}: SendEmailOptions<T>): Promise<{ success: boolean; error?: string }> {
  if (!resend) {
    logger.warn("Email skipped: RESEND_API_KEY is not set", { subject });
    return { success: false, error: "Missing RESEND_API_KEY" };
  }

  try {
    const { error } = await resend.emails.send({
      // Must be an address on a domain verified with Resend.
      from: process.env.EMAIL_FROM || DEFAULT_FROM,
      to,
      subject,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      react: React.createElement(Template as any, props as any),
    });

    if (error) {
      // The recipient address is left out of logs on purpose.
      logger.error("Email delivery failed", undefined, { subject, reason: error.message });
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err) {
    logger.error("Email delivery threw", err, { subject });
    return { success: false, error: err instanceof Error ? err.message : "Unknown email error" };
  }
}
