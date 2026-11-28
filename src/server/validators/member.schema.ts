import { z } from "zod";
import { paginationShape } from "./pagination.schema";
import { photoListField } from "./media.schema";
import { PHOTO_LIMITS } from "@/shared/constants/media";

export const getMembersSchema = z.object({
  ...paginationShape,
  role: z.enum(["Founder", "Resident", "Alumni"]).optional(),
  status: z.enum(["Pending", "Active", "Inactive", "Archived"]).optional(),
});

export const memberDataSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  type: z.enum(["Founder", "Resident", "Alumni"]).default("Resident"),
  status: z.enum(["Pending", "Active", "Inactive", "Archived"]).default("Pending"),
  bio: z.string().optional().or(z.literal("")),
  photos: photoListField(PHOTO_LIMITS.member),
  role: z.string().optional().or(z.literal("")),

  // Profile nested fields that we extract from raw data
  biography: z.string().optional(),
  khmer_biography: z.string().optional(),
  quote: z.string().optional(),
  vision: z.string().optional(),
  education: z.string().optional(),
  experience: z.string().optional(),
  achievements: z.string().optional(),
  linkedin: z.string().optional(),
  twitter: z.string().optional(),
  facebook: z.string().optional(),
  github: z.string().optional(),
});

export const updateMemberSchema = z.object({
  id: z.string().uuid("Invalid member ID"),
  data: memberDataSchema,
});

export const deleteMemberSchema = z.object({
  id: z.string().uuid("Invalid member ID"),
});

export type GetMembersInput = z.infer<typeof getMembersSchema>;
