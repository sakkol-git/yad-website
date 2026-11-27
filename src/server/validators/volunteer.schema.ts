import { z } from "zod";
import { paginationShape } from "./pagination.schema";

export const getVolunteersSchema = z.object({
  page: paginationShape.page,
  limit: paginationShape.limit,
});

export const updateVolunteerStatusSchema = z.object({
  id: z.string().uuid("Invalid volunteer ID"),
  newStatus: z.enum(["Pending", "Approved", "Rejected", "Completed"]),
});
