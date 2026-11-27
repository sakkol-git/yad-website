"use server";

import { quickFormSchema } from "../validators/contact.schema";
import { sendEmail } from "@/lib/email/send";
import VolunteerConfirmationEmail from "@/lib/email/templates/VolunteerConfirmationEmail";
import NoticeEmail from "@/lib/email/templates/NoticeEmail";
import { notifyStaff } from "@/lib/email/notify";
import { createSafeAction } from "@/shared/lib/safe-action";
import { UserFacingError } from "../errors";

/** Topics that are an offer to give time, which get the volunteer confirmation. */
const VOLUNTEER_TOPICS = new Set(["volunteer", "mentor"]);

export const submitQuickFormAction = createSafeAction(
  {
    schema: quickFormSchema,
    role: "public",
    rateLimit: { key: "quickform", limit: 5, window: "10m" },
  },
  async ({ firstName, lastName, email, interest, message }, { adminClient }) => {
    const { error } = await adminClient.from("inquiries").insert({
      first_name: firstName,
      last_name: lastName,
      email,
      interest,
      message: message || "",
      status: "Pending",
    });

    if (error) {
      throw new UserFacingError("We couldn't send your message. Please try again.");
    }

    const confirmation = VOLUNTEER_TOPICS.has(interest)
      ? sendEmail({
          to: email,
          subject: "We've received your volunteer interest — YAD Cambodia",
          template: VolunteerConfirmationEmail,
          props: {
            volunteerName: firstName,
            submittedAt: new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            }),
          },
        })
      : sendEmail({
          to: email,
          subject: "We've received your message — YAD Cambodia",
          template: NoticeEmail,
          props: {
            heading: "Thank you for contacting us",
            lines: [`Hello ${firstName},`, "We have your message and will reply soon."],
          },
        });

    await Promise.all([
      confirmation,
      notifyStaff("New website inquiry", [
        `Topic: ${interest}.`,
        "Read it under Admin > Inquiries.",
      ]),
    ]);

    return true;
  },
);
