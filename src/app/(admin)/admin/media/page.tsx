import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { currentHref, parsePage, parsePageSize } from "@/lib/query";
import { logger } from "@/lib/logger";
import { createClient } from "@/shared/lib/supabase/server";
import { createAdminClient } from "@/shared/lib/supabase/admin";
import { getCurrentRole } from "@/server/permissions";
import { isStaff } from "@/server/permissions/roles";
import { findLinkedImages, type LinkedImage } from "@/server/actions/media-import.actions";
import { listMediaLibrary } from "@/server/services/media-library.service";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";
import { isMediaCategory, MEDIA_LIMITS_TEXT } from "@/shared/constants/media";
import { MediaLibrary } from "./MediaLibrary";
import { ImportLinkedImages } from "./ImportLinkedImages";

export const metadata: Metadata = { title: "Media library" };

export default async function MediaPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const session = await createClient();
  const role = await getCurrentRole(session);
  if (!isStaff(role)) redirect("/admin/dashboard");

  const searchParams = await props.searchParams;
  const page = parsePage(searchParams.page);
  const size = parsePageSize(searchParams.size);
  const search = typeof searchParams.search === "string" ? searchParams.search : undefined;
  const category = isMediaCategory(searchParams.type) ? searchParams.type : undefined;
  const usage =
    searchParams.usage === "used" || searchParams.usage === "unused"
      ? searchParams.usage
      : undefined;

  const admin = createAdminClient();
  const library = await listMediaLibrary(session, admin, role, {
    search,
    category,
    usage,
    page,
    limit: size,
  }).catch((error: unknown) => {
    logger.error("Media library couldn't be loaded", error);
    return null;
  });

  // Copying images linked from other websites stays an admin task.
  let linked: LinkedImage[] | null = null;
  if (role === "admin") {
    linked = await findLinkedImages(admin).catch((error: unknown) => {
      logger.warn("Linked images couldn't be listed", { error: String(error) });
      return null;
    });
  }

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Media library"
        description={`Every image used on the website, by program, center and record. ${MEDIA_LIMITS_TEXT}`}
        actions={<AddRecordButton label="Upload image" />}
      />
      {library ? (
        <MediaLibrary
          items={library.items}
          count={library.count}
          page={page}
          pageSize={size}
          isFiltered={!!(search || category || usage)}
          role={role!}
        />
      ) : (
        <LoadError what="Images" retryHref={currentHref("/admin/media", searchParams)} />
      )}
      {linked && linked.length > 0 && (
        <div className="mt-10">
          <ImportLinkedImages linked={linked} />
        </div>
      )}
    </AdminPageLayout>
  );
}
