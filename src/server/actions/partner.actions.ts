"use server";

import { revalidatePath, updateTag } from "next/cache";
import { createSafeAction } from "@/shared/lib/safe-action";
import { partnersService } from "../services/partners.service";
import { recordAudit } from "../services/audit.service";
import {
  getPartnersSchema,
  partnerDataSchema,
  updatePartnerSchema,
  deletePartnerSchema,
} from "../validators/partner.schema";
import { CACHE_TAGS } from "@/server/cache-tags";

function refresh() {
  updateTag(CACHE_TAGS.partners);
  revalidatePath("/admin/partners");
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
  async (data, { sessionClient, user }) => {
    const created = await partnersService.create(sessionClient, data);
    await recordAudit(user!.id, "CREATE", "partners", created.id);
    refresh();
    return true;
  },
);

export const updatePartner = createSafeAction(
  { schema: updatePartnerSchema, role: "manager" },
  async ({ id, data }, { sessionClient, user }) => {
    await partnersService.update(sessionClient, id, data);
    await recordAudit(user!.id, "UPDATE", "partners", id);
    refresh();
    return true;
  },
);

export const deletePartner = createSafeAction(
  { schema: deletePartnerSchema, role: "manager" },
  async ({ id }, { sessionClient, user }) => {
    await partnersService.delete(sessionClient, id);
    await recordAudit(user!.id, "DELETE", "partners", id);
    refresh();
    return true;
  },
);
