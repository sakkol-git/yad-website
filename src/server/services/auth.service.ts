import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "@/shared/types/supabase";
import { isStaff } from "../permissions/roles";
import { PermissionsError } from "../permissions";
import { AuthRepository } from "../repositories/auth";

export class AuthService {
  private repository: AuthRepository;

  constructor() {
    this.repository = new AuthRepository();
  }

  async login(supabase: SupabaseClient<Database>, email: string, password: string) {
    const { data: authData, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw error;
    }

    try {
      if (!authData.user) throw new PermissionsError("Staff access is required.");
      const roleData = await this.repository.getUserRole(supabase, authData.user.id);
      if (!isStaff(roleData?.role)) {
        throw new PermissionsError("Sign-in is available to YAD staff and administrators only.");
      }
      return { user: authData.user, role: roleData.role };
    } catch (error) {
      // Reject the newly created session as well as the UI when staff access cannot be verified.
      const { error: signOutError } = await supabase.auth.signOut({ scope: "local" });
      if (signOutError) throw signOutError;
      throw error;
    }
  }

  async register(
    supabase: SupabaseClient<Database>,
    email: string,
    password: string,
    firstName: string,
    lastName: string,
  ) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
        },
      },
    });

    if (error) {
      throw error;
    }

    return data;
  }

  async logout(supabase: SupabaseClient<Database>) {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw error;
    }
  }

  async signInWithGoogle(supabase: SupabaseClient<Database>, redirectTo: string) {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo,
        skipBrowserRedirect: true,
        queryParams: { prompt: "select_account" },
      },
    });

    if (error) {
      throw error;
    }

    return data;
  }
}

export const authService = new AuthService();
