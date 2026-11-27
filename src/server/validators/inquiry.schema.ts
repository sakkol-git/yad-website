import { z } from "zod";
import { paginationShape } from "./pagination.schema";

export const getInquiriesSchema = z.object({
  page: paginationShape.page,
  pageSize: z.number().int().min(1).max(100).default(20),
});

export const updateInquiryStatusSchema = z.object({
  id: z.string().uuid("Invalid inquiry ID"),
  status: z.enum(["Pending", "Reviewed", "Contacted", "Closed"]),
});
