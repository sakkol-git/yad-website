import { z } from "zod";
import { paginationShape } from "./pagination.schema";

export const getPartnersSchema = z.object(paginationShape);

export type GetPartnersInput = z.infer<typeof getPartnersSchema>;

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => v || null);

export const partnerDataSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(200),
  contact_person: optionalText(200),
  email: z
    .union([z.literal(""), z.string().email("Invalid email")])
    .optional()
    .transform((v) => v || null),
  phone: optionalText(50),
  partnership_type: optionalText(100),
  notes: optionalText(2000),
  logo_url: z
    .union([z.literal(""), z.url({ protocol: /^https?$/, error: "Must be a valid URL" })])
    .optional()
    .transform((v) => v || null),
});

export const updatePartnerSchema = z.object({
  id: z.string().uuid("Invalid partner ID"),
  data: partnerDataSchema,
});

export const deletePartnerSchema = z.object({ id: z.string().uuid("Invalid partner ID") });
