import type { Metadata } from "next";
import { requireAdminPage } from "@/server/permissions/page-guards";
import { createAdminClient } from "@/shared/lib/supabase/admin";
import { findLinkedImages } from "@/server/actions/media-import.actions";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { ImportLinkedImages } from "./ImportLinkedImages";

export const metadata: Metadata = { title: "Image storage | YAD Admin" };

export default async function MediaPage() {
  await requireAdminPage();
  const linked = await findLinkedImages(createAdminClient());

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Image storage"
        description="Images shown from other websites can disappear without warning. Copy them into our own storage."
      />
      <ImportLinkedImages linked={linked} />
    </AdminPageLayout>
  );
}
