import { z } from "zod";

export const createDonationDraftSchema = z.object({
  amount: z
    .number()
    .min(1, "Minimum donation is $1")
    .max(100000, "Please contact us for gifts above $100,000"),
  firstName: z.string().trim().min(1, "First name is required").max(100),
  lastName: z.string().trim().min(1, "Last name is required").max(100),
  email: z.string().email("Invalid email address"),
});

export const getDonationByIdSchema = z.object({
  id: z.string().uuid("Invalid donation ID"),
});

export const submitLocalPaymentSchema = z.object({
  id: z.string().uuid("Invalid donation ID"),
  referenceId: z.string().min(1, "Reference ID is required"),
  method: z.enum(["khqr", "bank_transfer"]),
});
