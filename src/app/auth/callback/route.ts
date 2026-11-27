import { NextResponse } from "next/server";
import { createClient } from "@/shared/lib/supabase/server";
import { safeRedirectPath } from "@/lib/safe-redirect";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = safeRedirectPath(searchParams.get("next"), "/auth/redirect");

  if (!code) {
    return NextResponse.redirect(`${origin}/auth/login?error=auth_failed`);
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      console.error("Supabase Auth Error during code exchange:", error);
      return NextResponse.redirect(`${origin}/auth/login?error=auth_failed`);
    }

    return NextResponse.redirect(`${origin}${next}`);
  } catch (err) {
    console.error("Unhandled Server Error in callback route:", err);
    return NextResponse.redirect(`${origin}/auth/login?error=auth_failed`);
  }
}
