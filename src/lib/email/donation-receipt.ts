import { sendEmail } from "./send";
import DonationReceiptEmail from "./templates/DonationReceiptEmail";

export async function sendDonationReceipt(input: {
  to: string;
  donorName: string;
  amount: number;
  currency?: string;
  donationId: string;
  projectName?: string;
}) {
  return sendEmail({
    to: input.to,
    subject: "Your donation receipt — YAD Cambodia",
    template: DonationReceiptEmail,
    props: {
      donorName: input.donorName,
      amount: input.amount,
      currency: input.currency || "usd",
      donationId: input.donationId,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      projectName: input.projectName || "YAD Cambodia General Fund",
      orgName: "Youth Advancement for Development (YAD) Cambodia",
    },
  });
}
