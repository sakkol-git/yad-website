"use server";

import { createSafeAction } from "@/shared/lib/safe-action";
import { sanitizeSearch } from "@/lib/query";
import { revalidatePath } from "next/cache";
import * as Sentry from "@sentry/nextjs";
import { recordAudit } from "../services/audit.service";
import { getInquiriesSchema, updateInquiryStatusSchema } from "../validators/inquiry.schema";

export const getInquiriesAction = createSafeAction(
  { schema: getInquiriesSchema, role: "admin" },
  async ({ page, pageSize, search, status }, { adminClient: supabaseAdmin }) => {
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let query = supabaseAdmin.from("inquiries").select("*", { count: "exact" });
    const term = sanitizeSearch(search);
    if (term) {
      query = query.or(
        `first_name.ilike.%${term}%,last_name.ilike.%${term}%,email.ilike.%${term}%`,
      );
    }
    if (status) query = query.eq("status", status);

    const { data, count, error } = await query
      .order("created_at", { ascending: false })
      .range(from, to);

    if (error) {
      Sentry.captureException(error);
      throw error;
    }

    return { data, count };
  },
);

export const updateInquiryStatusAction = createSafeAction(
  { schema: updateInquiryStatusSchema, role: "admin" },
  async ({ id, status }, { adminClient: supabaseAdmin, user }) => {
    const { error } = await supabaseAdmin.from("inquiries").update({ status }).eq("id", id);

    if (error) {
      Sentry.captureException(error);
      throw error;
    }

    await recordAudit(user!.id, "UPDATE_STATUS", "inquiries", id, { status });
    revalidatePath("/admin/inquiries");
    return true;
  },
);
