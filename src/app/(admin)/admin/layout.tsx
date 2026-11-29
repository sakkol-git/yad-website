import { AdminLayoutClient } from "@/shared/components/admin/AdminLayoutClient";
import { Metadata } from "next";
import { createClient } from "@/shared/lib/supabase/server";
import { createAdminClient } from "@/shared/lib/supabase/admin";
import { redirect } from "next/navigation";
import { STAFF_LOGIN_PATH } from "@/lib/staff-access";
import { isStaff } from "@/server/permissions/roles";
import { getAttentionCounts } from "@/server/services/attention.service";
import { logger } from "@/lib/logger";

export const metadata: Metadata = {
  title: { template: "%s | YAD staff", default: "YAD staff" },
  robots: "noindex, nofollow",
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(STAFF_LOGIN_PATH);
  }

  const { data: roleData } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .single();

  if (!roleData || !isStaff(roleData.role)) {
    redirect(`${STAFF_LOGIN_PATH}?error=staff_only`);
  }

  // Badges are a convenience: if counting fails, the sidebar shows none rather than a wrong number.
  const counts = await getAttentionCounts(createAdminClient(), roleData.role).catch(
    (error: unknown) => {
      logger.warn("Staff sidebar counts could not be loaded", { error: String(error) });
      return null;
    },
  );

  return (
    <AdminLayoutClient role={roleData.role} email={user.email ?? null} counts={counts}>
      {children}
    </AdminLayoutClient>
  );
}
