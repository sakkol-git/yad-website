import { STAFF_LOGIN_PATH, staffRedirectPath } from "@/lib/staff-access";
import { isStaff } from "@/server/permissions/roles";
import { createServerClient } from "@supabase/ssr";
import { sessionCookieOptions } from "./session-cookies";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  if (pathname === "/portal" || pathname.startsWith("/portal/") || pathname === "/auth/register") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookieOptions: sessionCookieOptions(),
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    },
  );

  // refreshing the auth token
  const {
    data: { user },
  } = await supabase.auth.getUser();

  function redirectWithCookies(url: URL) {
    const response = NextResponse.redirect(url);
    for (const cookie of supabaseResponse.cookies.getAll()) response.cookies.set(cookie);
    return response;
  }

  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
  if (isAdminRoute && !user) {
    const loginUrl = new URL(STAFF_LOGIN_PATH, request.url);
    loginUrl.searchParams.set("redirectedFrom", pathname + request.nextUrl.search);
    return redirectWithCookies(loginUrl);
  }

  // Only verified staff skip the login form. Non-staff sessions must not enter a redirect loop.
  if (pathname === STAFF_LOGIN_PATH && user) {
    const { data: roleData } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .maybeSingle();
    if (isStaff(roleData?.role)) {
      return redirectWithCookies(
        new URL(staffRedirectPath(request.nextUrl.searchParams.get("redirectedFrom")), request.url),
      );
    }
  }

  return supabaseResponse;
}
