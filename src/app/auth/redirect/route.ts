import { NextResponse } from "next/server";
import { createClient } from "@/shared/lib/supabase/server";
import { isStaff } from "@/server/permissions/roles";
import { STAFF_LOGIN_PATH, staffRedirectPath } from "@/lib/staff-access";

export async function GET(request: Request) {
  const { origin, searchParams } = new URL(request.url);
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.redirect(`${origin}${STAFF_LOGIN_PATH}`);
  }

  const { data: roleData } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .single();

  if (!isStaff(roleData?.role)) {
    return NextResponse.redirect(`${origin}${STAFF_LOGIN_PATH}?error=staff_only`);
  }
  return NextResponse.redirect(`${origin}${staffRedirectPath(searchParams.get("redirectedFrom"))}`);
}
