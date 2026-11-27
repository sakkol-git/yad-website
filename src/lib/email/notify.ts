import { sendEmail } from "./send";
import NoticeEmail from "./templates/NoticeEmail";

/**
 * Tells staff something needs attention. Set STAFF_NOTIFICATION_EMAIL to enable.
 * Keep personal data to a minimum: details belong in the admin area.
 */
export async function notifyStaff(subject: string, lines: string[]): Promise<void> {
  const to = process.env.STAFF_NOTIFICATION_EMAIL;
  if (!to) return;
  await sendEmail({
    to,
    subject: `[YAD admin] ${subject}`,
    template: NoticeEmail,
    props: { heading: subject, lines },
  });
}
