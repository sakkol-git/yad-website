import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "@/shared/types/supabase";
import { STAFF_ROLES } from "./roles";

export class PermissionsError extends Error {
  constructor(message: string = "Forbidden: Insufficient permissions") {
    super(message);
    this.name = "PermissionsError";
  }
}

export const requireAuth = async (supabase: SupabaseClient<Database>) => {
  // getUser() revalidates the JWT with Supabase Auth; getSession() trusts the cookie.
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) {
    throw new PermissionsError("Unauthorized: You must be logged in");
  }
  return user;
};

export const requireRole = async (supabase: SupabaseClient<Database>, allowedRoles: string[]) => {
  const user = await requireAuth(supabase);

  let role = "user";
  const { data } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (data?.role) {
    role = data.role as string;
  }

  if (!allowedRoles.includes(role)) {
    throw new PermissionsError(`Forbidden: Requires one of roles: ${allowedRoles.join(", ")}`);
  }

  return user;
};

export const requireAdmin = async (supabase: SupabaseClient<Database>) => {
  return requireRole(supabase, ["admin"]);
};

export const requireAdminOrManager = async (supabase: SupabaseClient<Database>) => {
  return requireRole(supabase, [...STAFF_ROLES]);
};

/** The signed-in person's role, or null when signed out. For showing the right controls. */
export const getCurrentRole = async (supabase: SupabaseClient<Database>) => {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();
  return data?.role ?? "user";
};
