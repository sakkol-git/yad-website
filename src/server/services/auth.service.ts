import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "@/shared/types/supabase";

/** Staff sign in with Google only; access is decided by the role check in the callback. */
export class AuthService {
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
