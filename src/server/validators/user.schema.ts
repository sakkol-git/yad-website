import { z } from "zod";
import { paginationShape } from "./pagination.schema";

export const getUsersSchema = z.object(paginationShape);

export const createUserSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["admin", "manager", "user"]).default("user"),
});

export const updateUserRoleSchema = z.object({
  userId: z.string().uuid("Invalid user ID"),
  role: z.enum(["admin", "manager", "user"]),
});

export const deleteUserSchema = z.object({
  userId: z.string().uuid("Invalid user ID"),
});
