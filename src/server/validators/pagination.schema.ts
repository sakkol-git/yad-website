import { z } from "zod";

export const paginationShape = {
  page: z.number().int().min(1).max(100_000).default(1),
  limit: z.number().int().min(1).max(100).default(10),
  search: z.string().max(200).optional(),
};
