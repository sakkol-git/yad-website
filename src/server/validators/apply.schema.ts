import { z } from "zod";
import { honeypotField } from "./honeypot";

export const submitStudentApplicationSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(100),
  lastName: z.string().trim().min(1, "Last name is required").max(100),
  email: z.string().email("Invalid email address").max(254),
  phone: z.string().trim().min(1, "Phone is required").max(50),
  educationLevel: z.string().min(1, "Education level is required").max(100),
  essay: z.string().trim().min(1, "Essay is required").max(10000),
  website: honeypotField,
});

export const updateApplicationStatusSchema = z.object({
  id: z.string().uuid("Invalid application ID"),
  newStatus: z.enum(["pending", "reviewed", "accepted", "rejected"]),
});
