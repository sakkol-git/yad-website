import { z } from "zod";
import { paginationShape } from "./pagination.schema";

export const VOLUNTEER_STATUSES = ["Pending", "Approved", "Rejected", "Completed"] as const;

export const getVolunteersSchema = z.object({
  page: paginationShape.page,
  limit: paginationShape.limit,
  search: paginationShape.search,
  status: z.enum(VOLUNTEER_STATUSES).optional(),
});

export const updateVolunteerStatusSchema = z.object({
  id: z.string().uuid("Invalid volunteer ID"),
  newStatus: z.enum(VOLUNTEER_STATUSES),
});
