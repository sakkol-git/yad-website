import { redirect } from "next/navigation";
import { STAFF_LOGIN_PATH, staffRedirectPath } from "@/lib/staff-access";

/** Old bookmarks resolve to the single staff sign-in page. */
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirectedFrom?: string }>;
}) {
  const { redirectedFrom } = await searchParams;
  redirect(
    redirectedFrom
      ? `${STAFF_LOGIN_PATH}?redirectedFrom=${encodeURIComponent(staffRedirectPath(redirectedFrom))}`
      : STAFF_LOGIN_PATH,
  );
}
