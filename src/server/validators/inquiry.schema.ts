import { z } from "zod";
import { paginationShape } from "./pagination.schema";

export const INQUIRY_STATUSES = ["Pending", "Reviewed", "Contacted", "Closed"] as const;

export const getInquiriesSchema = z.object({
  page: paginationShape.page,
  pageSize: z.number().int().min(1).max(100).default(20),
  search: paginationShape.search,
  status: z.enum(INQUIRY_STATUSES).optional(),
});

export const updateInquiryStatusSchema = z.object({
  id: z.string().uuid("Invalid inquiry ID"),
  status: z.enum(INQUIRY_STATUSES),
});
