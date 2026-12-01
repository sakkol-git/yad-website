"use server";

import { revalidatePath } from "next/cache";
import { usersService } from "../services/users.service";
import { recordAudit } from "../services/audit.service";
import { createSafeAction } from "@/shared/lib/safe-action";
import {
  getUsersSchema,
  addStaffSchema,
  changeStaffRoleSchema,
  removeStaffAccessSchema,
} from "../validators/user.schema";

export const getUsers = createSafeAction(
  { schema: getUsersSchema, role: "admin" },
  async ({ page, limit, search }, { adminClient }) => {
    return await usersService.getStaffAccounts(adminClient, page, limit, search);
  },
);

export const addStaff = createSafeAction(
  { schema: addStaffSchema, role: "admin" },
  async ({ email, role }, { adminClient, user }) => {
    const { id, existingAccount } = await usersService.addStaff(adminClient, email, role);
    await recordAudit(user!.id, "CREATE", "users", id, { role, existingAccount });
    revalidatePath("/admin/users");
    return true;
  },
);

export const changeStaffRole = createSafeAction(
  { schema: changeStaffRoleSchema, role: "admin" },
  async ({ userId, role }, { adminClient, user }) => {
    await usersService.changeStaffRole(adminClient, user!.id, userId, role);
    await recordAudit(user!.id, "UPDATE_ROLE", "users", userId, { role });
    revalidatePath("/admin/users");
    return true;
  },
);

export const removeStaffAccess = createSafeAction(
  { schema: removeStaffAccessSchema, role: "admin" },
  async ({ userId }, { adminClient, user }) => {
    await usersService.removeAccess(adminClient, user!.id, userId);
    await recordAudit(user!.id, "REMOVE_ACCESS", "users", userId);
    revalidatePath("/admin/users");
    return true;
  },
);
