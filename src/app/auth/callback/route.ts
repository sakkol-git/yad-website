import { NextResponse } from "next/server";
import { createClient } from "@/shared/lib/supabase/server";
import { STAFF_LOGIN_PATH, staffRedirectPath } from "@/lib/staff-access";
import { getCurrentRole } from "@/server/permissions";
import { isStaff } from "@/server/permissions/roles";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = staffRedirectPath(searchParams.get("next"));

  if (!code) {
    // With new sign-ups turned off, Supabase refuses a Google account nobody has added.
    const reason =
      searchParams.get("error_code") === "signup_disabled" ? "staff_only" : "auth_failed";
    return NextResponse.redirect(`${origin}${STAFF_LOGIN_PATH}?error=${reason}`);
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      console.error("Supabase Auth Error during code exchange:", error);
      return NextResponse.redirect(`${origin}${STAFF_LOGIN_PATH}?error=auth_failed`);
    }

    if (!isStaff(await getCurrentRole(supabase))) {
      const { error: signOutError } = await supabase.auth.signOut({ scope: "local" });
      if (signOutError) throw signOutError;
      return NextResponse.redirect(`${origin}${STAFF_LOGIN_PATH}?error=staff_only`);
    }
    return NextResponse.redirect(`${origin}${next}`);
  } catch (err) {
    console.error("Unhandled Server Error in callback route:", err);
    return NextResponse.redirect(`${origin}${STAFF_LOGIN_PATH}?error=auth_failed`);
  }
}
