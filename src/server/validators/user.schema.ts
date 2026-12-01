import { z } from "zod";
import { paginationShape } from "./pagination.schema";
import { STAFF_ROLES } from "../permissions/roles";

export const getUsersSchema = z.object(paginationShape);

const email = z.string().trim().toLowerCase().email("Invalid email address");
const role = z.enum(STAFF_ROLES, { message: "Choose Administrator or Manager" });

/** Typed twice: a mistyped address would give a stranger staff access. */
export const addStaffSchema = z
  .object({ email, confirmEmail: z.string().trim().toLowerCase(), role })
  .refine((data) => data.email === data.confirmEmail, {
    message: "The email addresses don't match",
    path: ["confirmEmail"],
  });

export const changeStaffRoleSchema = z.object({
  userId: z.string().uuid("Invalid user ID"),
  role,
});

export const removeStaffAccessSchema = z.object({
  userId: z.string().uuid("Invalid user ID"),
});
