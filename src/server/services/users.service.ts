import { randomBytes } from "node:crypto";
import { SupabaseClient, User } from "@supabase/supabase-js";
import { Database } from "@/shared/types/supabase";
import { UserFacingError } from "../errors";
import { isStaff, STAFF_ROLES, type StaffRole } from "../permissions/roles";
import { logger } from "@/lib/logger";

type Admin = SupabaseClient<Database>;

const AUTH_PAGE_SIZE = 1000;

/** Every auth user, fetched page by page (the Auth API caps one page at 1000). */
export async function listAllAuthUsers(admin: Admin): Promise<User[]> {
  const all: User[] = [];
  for (let page = 1; ; page++) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: AUTH_PAGE_SIZE });
    if (error) throw new Error(`Failed to fetch users: ${error.message}`);
    all.push(...data.users);
    if (data.users.length < AUTH_PAGE_SIZE) return all;
  }
}

const ADD_FAILED = "Couldn't give this person access. Try again.";

export class UsersService {
  /** Accounts with staff access. Other accounts can't sign in, so they aren't listed. */
  async getStaffAccounts(admin: Admin, page = 1, limit = 10, search?: string) {
    // The Auth API has no text search, so filtering happens in memory.
    const users = await listAllAuthUsers(admin);

    const { data: roles, error } = await admin
      .from("user_roles")
      .select("user_id, role")
      .in("role", [...STAFF_ROLES]);
    if (error) throw new Error(`Failed to fetch user roles: ${error.message}`);
    const roleById = new Map((roles ?? []).map((r) => [r.user_id, r.role]));

    let rows = users
      .flatMap((user) => {
        const role = roleById.get(user.id);
        if (!role) return [];
        return {
          id: user.id,
          email: user.email || "",
          created_at: user.created_at,
          last_sign_in_at: user.last_sign_in_at || undefined,
          role,
        };
      })
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    if (search) {
      const needle = search.toLowerCase();
      rows = rows.filter(
        (u) => u.email.toLowerCase().includes(needle) || u.role.toLowerCase().includes(needle),
      );
    }

    const from = (page - 1) * limit;
    return { data: rows.slice(from, from + limit), count: rows.length };
  }

  /**
   * Gives an email address staff access. The person signs in with Google, which Supabase links to
   * the account by its verified email, so nobody sets or shares a password.
   */
  async addStaff(admin: Admin, email: string, role: StaffRole) {
    const { data, error } = await admin.auth.admin.createUser({ email, email_confirm: true });

    if (error) {
      if (error.code !== "email_exists" && !/already/i.test(error.message)) {
        logger.error("Staff account could not be created", error);
        throw new UserFacingError(ADD_FAILED);
      }
      return { id: await this.restoreAccess(admin, email, role), existingAccount: true };
    }

    const { error: roleError } = await admin
      .from("user_roles")
      .upsert({ user_id: data.user.id, role });
    if (roleError) {
      await admin.auth.admin.deleteUser(data.user.id);
      throw new UserFacingError(ADD_FAILED);
    }
    return { id: data.user.id, existingAccount: false };
  }

  /** For an address that already has an account: removed staff, or an old public registration. */
  private async restoreAccess(admin: Admin, email: string, role: StaffRole) {
    const account = (await listAllAuthUsers(admin)).find((u) => u.email?.toLowerCase() === email);
    if (!account) throw new UserFacingError(ADD_FAILED);
    if (isStaff(await this.getRole(admin, account.id))) {
      throw new UserFacingError("This person already has access. Use Change access instead.");
    }

    // An older account may carry a password that someone else chose. Replace it with one nobody
    // knows before the account gains staff access.
    const { error } = await admin.auth.admin.updateUserById(account.id, {
      password: `${randomBytes(32).toString("base64url")}aA1!`,
      email_confirm: true,
    });
    if (error) {
      logger.error("Old password could not be replaced", error);
      throw new UserFacingError(ADD_FAILED);
    }

    const { error: roleError } = await admin
      .from("user_roles")
      .upsert({ user_id: account.id, role });
    if (roleError) throw new UserFacingError(ADD_FAILED);
    return account.id;
  }

  private async getRole(admin: Admin, userId: string) {
    const { data, error } = await admin
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .maybeSingle();
    if (error) throw error;
    return data?.role;
  }

  /** Blocks changes that would lock the acting admin, or every admin, out. */
  private async assertAdminCanBeRemoved(admin: Admin, actorId: string, targetId: string) {
    if (actorId === targetId) {
      throw new UserFacingError("You cannot remove your own admin access.");
    }
    const { data, error } = await admin.from("user_roles").select("user_id").eq("role", "admin");
    if (error) throw error;
    const admins = data ?? [];
    if (admins.length <= 1 && admins.some((a) => a.user_id === targetId)) {
      throw new UserFacingError("The last administrator cannot be removed.");
    }
  }

  /** Switches someone between staff roles. Granting access goes through addStaff only. */
  async changeStaffRole(admin: Admin, actorId: string, userId: string, role: StaffRole) {
    if (!isStaff(await this.getRole(admin, userId))) {
      throw new UserFacingError("This person no longer has access. Add their email again.");
    }
    if (role !== "admin") await this.assertAdminCanBeRemoved(admin, actorId, userId);
    const { error } = await admin.from("user_roles").upsert({ user_id: userId, role });
    if (error) throw new UserFacingError("Failed to change access.");
  }

  /** Ends staff access but keeps the account, so the audit log still shows who did what. */
  async removeAccess(admin: Admin, actorId: string, userId: string) {
    await this.assertAdminCanBeRemoved(admin, actorId, userId);
    const { error } = await admin.from("user_roles").upsert({ user_id: userId, role: "user" });
    if (error) throw new UserFacingError("Failed to remove access.");
  }
}

export const usersService = new UsersService();
