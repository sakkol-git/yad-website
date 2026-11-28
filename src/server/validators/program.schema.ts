import { z } from "zod";
import { paginationShape } from "./pagination.schema";
import { imageChangeField } from "./media.schema";

export const getProgramsSchema = z.object({
  ...paginationShape,
  status: z.enum(["Upcoming", "Active", "Completed", "Archived"]).optional(),
});

export const programDataSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  category: z.string().min(1, "Category is required"),
  status: z.enum(["Upcoming", "Active", "Completed", "Archived"]),
  // An empty date input means "not set"; Postgres rejects "".
  start_date: z
    .string()
    .nullable()
    .optional()
    .transform((v) => v || null),
  end_date: z
    .string()
    .nullable()
    .optional()
    .transform((v) => v || null),
  beneficiaries_count: z.number().int().min(0).default(0),
  image: imageChangeField,
});

export const updateProgramSchema = z.object({
  id: z.string().uuid("Invalid program ID"),
  data: programDataSchema,
});

export const deleteProgramSchema = z.object({
  id: z.string().uuid("Invalid program ID"),
});
