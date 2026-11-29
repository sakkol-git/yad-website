"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { Role } from "@/shared/types/roles";
import { afterLoadWhenIdle } from "@/shared/lib/when-idle";

interface AuthContextType {
  user: User | null;
  role: Role | null;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  role: null,
  isLoading: true,
});

/**
 * Signed-in state for the public navigation. The Supabase client (about 60 KB) is loaded once the
 * page has finished loading and the browser is idle, so visitors, who are mostly signed out, never
 * wait for it. Until then the navigation shows its placeholder for the account buttons.
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<Role | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe = () => {};

    const load = () =>
      import("@/shared/lib/supabase/client")
        .then(({ createClient }) => {
          if (cancelled) return;
          const supabase = createClient();

          const loadRole = async (userId: string) => {
            const { data, error: roleError } = await supabase
              .from("user_roles")
              .select("role")
              .eq("user_id", userId)
              .single();
            // PGRST116 is "no rows returned": a signed-in user without a staff role.
            if (roleError && roleError.code !== "PGRST116") {
              console.error("Error fetching user role:", roleError);
            } else if (data && !cancelled) {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              setRole((data as any).role as Role);
            }
          };

          const fetchSession = async () => {
            try {
              const {
                data: { session },
                error,
              } = await supabase.auth.getSession();
              if (error) throw error;
              if (cancelled) return;
              setUser(session?.user ?? null);
              if (session?.user) await loadRole(session.user.id);
            } catch (error) {
              console.error("Failed to fetch session in AuthProvider:", error);
            } finally {
              if (!cancelled) setIsLoading(false);
            }
          };

          fetchSession();

          const {
            data: { subscription },
          } = supabase.auth.onAuthStateChange(async (_event, session) => {
            try {
              if (cancelled) return;
              setUser(session?.user ?? null);
              if (session?.user) {
                await loadRole(session.user.id);
              } else {
                setRole(null);
              }
            } catch (error) {
              console.error("Failed to handle auth state change in AuthProvider:", error);
            } finally {
              if (!cancelled) setIsLoading(false);
            }
          });
          unsubscribe = () => subscription.unsubscribe();
        })
        .catch((error) => {
          // The client could not be loaded (e.g. offline): show the signed-out navigation.
          console.error("Failed to load the auth client:", error);
          if (!cancelled) setIsLoading(false);
        });
    const cancelLoad = afterLoadWhenIdle(load);

    return () => {
      cancelled = true;
      cancelLoad();
      unsubscribe();
    };
  }, []);

  return <AuthContext.Provider value={{ user, role, isLoading }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
