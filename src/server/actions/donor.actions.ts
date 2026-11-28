"use server";

import { createSafeAction } from "@/shared/lib/safe-action";
import { revalidatePath, updateTag } from "next/cache";
import { recordAudit } from "../services/audit.service";
import { CACHE_TAGS } from "@/server/cache-tags";
import { donorsService } from "../services/donors.service";
import { planImage, saveWithMedia } from "../media/apply";
import { deleteImages } from "../media/storage";
import { UserFacingError } from "../errors";
import {
  getDonorsSchema,
  donorDataSchema,
  updateDonorSchema,
  deleteDonorSchema,
} from "../validators/donor.schema";

export const getDonors = createSafeAction(
  { schema: getDonorsSchema, role: "admin" },
  async ({ page, limit, search }, { sessionClient }) => {
    const { data, count } = await donorsService.getDonors(
      sessionClient,
      page,
      limit,
      search,
      false,
    );
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return { data: data as any[], count };
  },
);

export const createDonor = createSafeAction(
  { schema: donorDataSchema, role: "admin" },
  async (parsedData, { sessionClient, adminClient, user }) => {
    const photo = await planImage(adminClient, parsedData.photo, null, "donor", user!.id);
    const dataToSubmit = {
      name: parsedData.name,
      email: parsedData.email || null,
      amount: parsedData.amount || null,
      donation_date: parsedData.donation_date || null,
      description: parsedData.description || null,
      avatar_url: photo.value,
      country: parsedData.country || null,
      is_public: parsedData.is_public,
      status: parsedData.status,
    };

    const created = await saveWithMedia([photo], () =>
      donorsService.create(sessionClient, dataToSubmit),
    );
    await recordAudit(user!.id, "CREATE", "donors", created.id);
    revalidatePath("/admin/donors");
    updateTag(CACHE_TAGS.donors);
    return true;
  },
);

export const updateDonor = createSafeAction(
  { schema: updateDonorSchema, role: "admin" },
  async ({ id, data: parsedData }, { sessionClient, adminClient, user }) => {
    const { data: current } = await adminClient
      .from("donors")
      .select("avatar_url")
      .eq("id", id)
      .maybeSingle();
    if (!current) throw new UserFacingError("This donor no longer exists.");
    const photo = await planImage(
      adminClient,
      parsedData.photo,
      current.avatar_url,
      "donor",
      user!.id,
    );
    const dataToSubmit = {
      name: parsedData.name,
      email: parsedData.email || null,
      amount: parsedData.amount || null,
      donation_date: parsedData.donation_date || null,
      description: parsedData.description || null,
      avatar_url: photo.value,
      country: parsedData.country || null,
      is_public: parsedData.is_public,
      status: parsedData.status,
    };

    await saveWithMedia([photo], () => donorsService.update(sessionClient, id, dataToSubmit));
    await recordAudit(user!.id, "UPDATE", "donors", id);
    revalidatePath("/admin/donors");
    updateTag(CACHE_TAGS.donors);
    return true;
  },
);

export const deleteDonor = createSafeAction(
  { schema: deleteDonorSchema, role: "admin" },
  async ({ id }, { sessionClient, adminClient, user }) => {
    const { data: current } = await adminClient
      .from("donors")
      .select("avatar_url")
      .eq("id", id)
      .maybeSingle();
    await donorsService.delete(sessionClient, id);
    await deleteImages(adminClient, [current?.avatar_url]);
    await recordAudit(user!.id, "DELETE", "donors", id);
    revalidatePath("/admin/donors");
    updateTag(CACHE_TAGS.donors);
    return true;
  },
);
