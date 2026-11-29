"use server";

import { revalidatePath, updateTag } from "next/cache";
import { createSafeAction } from "@/shared/lib/safe-action";
import { planImage, saveWithMedia } from "../media/apply";
import { deleteImages } from "../media/storage";
import { UserFacingError } from "../errors";
import { partnersService } from "../services/partners.service";
import { recordAudit } from "../services/audit.service";
import {
  getPartnersSchema,
  partnerDataSchema,
  updatePartnerSchema,
  deletePartnerSchema,
} from "../validators/partner.schema";
import { CACHE_TAGS } from "@/server/cache-tags";
import { isAllowedPartnershipType } from "@/shared/constants/partners";

function refresh() {
  updateTag(CACHE_TAGS.partners);
  revalidatePath("/admin/partners");
}

function assertPartnershipType(value: string | null, current?: string | null) {
  if (!isAllowedPartnershipType(value, current)) {
    throw new UserFacingError("Choose a partnership type from the list.");
  }
}

export const getPartners = createSafeAction(
  { schema: getPartnersSchema, role: "manager" },
  async (input, { sessionClient }) => {
    const { data, count } = await partnersService.getPartners(sessionClient, input);
    return { data: data ?? [], count };
  },
);

export const createPartner = createSafeAction(
  { schema: partnerDataSchema, role: "manager" },
  async ({ logo, ...data }, { sessionClient, adminClient, user }) => {
    assertPartnershipType(data.partnership_type);
    const logoPlan = await planImage(adminClient, logo, null, "partner", user!.id);
    const created = await saveWithMedia([logoPlan], () =>
      partnersService.create(sessionClient, { ...data, logo_url: logoPlan.value }),
    );
    await recordAudit(user!.id, "CREATE", "partners", created.id);
    refresh();
    return true;
  },
);

export const updatePartner = createSafeAction(
  { schema: updatePartnerSchema, role: "manager" },
  async ({ id, data: { logo, ...data } }, { sessionClient, adminClient, user }) => {
    const { data: current } = await adminClient
      .from("partners")
      .select("logo_url, partnership_type")
      .eq("id", id)
      .maybeSingle();
    if (!current) throw new UserFacingError("This partner no longer exists.");
    assertPartnershipType(data.partnership_type, current.partnership_type);
    const logoPlan = await planImage(adminClient, logo, current.logo_url, "partner", user!.id);
    await saveWithMedia([logoPlan], () =>
      partnersService.update(sessionClient, id, { ...data, logo_url: logoPlan.value }),
    );
    await recordAudit(user!.id, "UPDATE", "partners", id);
    refresh();
    return true;
  },
);

export const deletePartner = createSafeAction(
  { schema: deletePartnerSchema, role: "manager" },
  async ({ id }, { sessionClient, adminClient, user }) => {
    const { data: current } = await adminClient
      .from("partners")
      .select("logo_url")
      .eq("id", id)
      .maybeSingle();
    await partnersService.delete(sessionClient, id);
    await deleteImages(adminClient, [current?.logo_url]);
    await recordAudit(user!.id, "DELETE", "partners", id);
    refresh();
    return true;
  },
);
