import { redirect } from "next/navigation";
import { createClient } from "@/shared/lib/supabase/server";
import { getCurrentRole } from "./index";

/** For admin-only screens: managers are sent to the dashboard. */
export async function requireAdminPage(): Promise<void> {
  const role = await getCurrentRole(await createClient());
  if (role !== "admin") redirect("/admin/dashboard");
}
