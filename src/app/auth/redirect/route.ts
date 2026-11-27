import { NextResponse } from "next/server";
import { createClient } from "@/shared/lib/supabase/server";
import { homePathFor } from "@/server/permissions/roles";

export async function GET(request: Request) {
  const { origin } = new URL(request.url);
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.redirect(`${origin}/auth/login`);
  }

  const { data: roleData } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .single();

  return NextResponse.redirect(`${origin}${homePathFor(roleData?.role)}`);
}
