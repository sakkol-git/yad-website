import { z } from "zod";

const CURRENT_YEAR = new Date().getFullYear();

export const uploadReportSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title must be under 200 characters"),
  year: z
    .number({ error: "Year must be a number" })
    .int("Year must be an integer")
    .min(2000, "Year must be 2000 or later")
    .max(CURRENT_YEAR + 1, `Year cannot be more than ${CURRENT_YEAR + 1}`),
});

/** The new-report form: details plus the pending PDF upload. */
export const newReportSchema = uploadReportSchema.extend({
  file: z
    .string({ error: "Choose the PDF file" })
    .refine((v) => v !== "uploading", "Wait for the upload to finish.")
    .refine(
      (v) => /^upload:incoming\/report\/[0-9a-f-]+\/[0-9a-f-]+$/.test(v),
      "Choose the PDF file",
    )
    .transform((v) => v.slice("upload:".length)),
});

export type UploadReportInput = z.infer<typeof uploadReportSchema>;

export const updateReportSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title must be under 200 characters"),
  year: z
    .number({ error: "Year must be a number" })
    .int("Year must be an integer")
    .min(2000, "Year must be 2000 or later")
    .max(CURRENT_YEAR + 1, `Year cannot be more than ${CURRENT_YEAR + 1}`),
});

export type UpdateReportInput = z.infer<typeof updateReportSchema>;
