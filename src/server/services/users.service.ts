import { SupabaseClient, User } from "@supabase/supabase-js";
import { Database } from "@/shared/types/supabase";
import { UserFacingError } from "../errors";

type Admin = SupabaseClient<Database>;
type Role = Database["public"]["Tables"]["user_roles"]["Row"]["role"];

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

export class UsersService {
  async getAllUsersWithRoles(admin: Admin, page = 1, limit = 10, search?: string) {
    // The Auth API has no text search, so filtering happens in memory.
    const users = await listAllAuthUsers(admin);

    const { data: roles, error } = await admin.from("user_roles").select("user_id, role");
    if (error) throw new Error(`Failed to fetch user roles: ${error.message}`);
    const roleById = new Map((roles ?? []).map((r) => [r.user_id, r.role]));

    let rows = users
      .map((user) => ({
        id: user.id,
        email: user.email || "",
        created_at: user.created_at,
        last_sign_in_at: user.last_sign_in_at || undefined,
        role: roleById.get(user.id) ?? ("user" as Role),
      }))
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    if (search) {
      const needle = search.toLowerCase();
      rows = rows.filter(
        (u) => u.email.toLowerCase().includes(needle) || u.role.toLowerCase().includes(needle),
      );
    }

    const from = (page - 1) * limit;
    return {
      data: rows.slice(from, from + limit),
      count: rows.length,
      adminsCount: rows.filter((u) => u.role === "admin").length,
    };
  }

  async createUser(admin: Admin, email: string, password: string, role: Role) {
    const { data, error } = await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });
    if (error) {
      throw new UserFacingError(
        /already/i.test(error.message)
          ? "An account with this email already exists."
          : "Failed to create the user.",
      );
    }

    const { error: roleError } = await admin
      .from("user_roles")
      .upsert({ user_id: data.user.id, role });
    if (roleError) {
      await admin.auth.admin.deleteUser(data.user.id);
      throw new UserFacingError("Failed to assign role to user.");
    }
    return data.user.id;
  }

  /** Blocks changes that would lock the acting admin, or every admin, out. */
  private async assertAdminCanBeRemoved(admin: Admin, actorId: string, targetId: string) {
    if (actorId === targetId) {
      throw new UserFacingError("You cannot remove your own admin access or account.");
    }
    const { data, error } = await admin.from("user_roles").select("user_id").eq("role", "admin");
    if (error) throw error;
    const admins = data ?? [];
    if (admins.length <= 1 && admins.some((a) => a.user_id === targetId)) {
      throw new UserFacingError("The last administrator cannot be removed.");
    }
  }

  async updateUserRole(admin: Admin, actorId: string, userId: string, role: Role) {
    if (role !== "admin") await this.assertAdminCanBeRemoved(admin, actorId, userId);
    const { error } = await admin.from("user_roles").upsert({ user_id: userId, role });
    if (error) throw new UserFacingError("Failed to update user role.");
  }

  async deleteUser(admin: Admin, actorId: string, userId: string) {
    await this.assertAdminCanBeRemoved(admin, actorId, userId);
    const { error } = await admin.auth.admin.deleteUser(userId);
    if (error) throw new UserFacingError("Failed to delete user.");
  }
}

export const usersService = new UsersService();
