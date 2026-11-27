"use server";

import { revalidatePath } from "next/cache";
import { usersService } from "../services/users.service";
import { recordAudit } from "../services/audit.service";
import { createSafeAction } from "@/shared/lib/safe-action";
import {
  getUsersSchema,
  createUserSchema,
  updateUserRoleSchema,
  deleteUserSchema,
} from "../validators/user.schema";

export const getUsers = createSafeAction(
  { schema: getUsersSchema, role: "admin" },
  async ({ page, limit, search }, { adminClient }) => {
    return await usersService.getAllUsersWithRoles(adminClient, page, limit, search);
  },
);

export const createUser = createSafeAction(
  { schema: createUserSchema, role: "admin" },
  async ({ email, password, role }, { adminClient, user }) => {
    const id = await usersService.createUser(adminClient, email, password, role);
    await recordAudit(user!.id, "CREATE", "users", id, { role });
    revalidatePath("/admin/users");
    return true;
  },
);

export const updateUser = createSafeAction(
  { schema: updateUserRoleSchema, role: "admin" },
  async ({ userId, role }, { adminClient, user }) => {
    await usersService.updateUserRole(adminClient, user!.id, userId, role);
    await recordAudit(user!.id, "UPDATE_ROLE", "users", userId, { role });
    revalidatePath("/admin/users");
    return true;
  },
);

export const deleteUser = createSafeAction(
  { schema: deleteUserSchema, role: "admin" },
  async ({ userId }, { adminClient, user }) => {
    await usersService.deleteUser(adminClient, user!.id, userId);
    await recordAudit(user!.id, "DELETE", "users", userId);
    revalidatePath("/admin/users");
    return true;
  },
);
