"use server";

import { createSafeAction } from "@/shared/lib/safe-action";
import { sanitizeSearch } from "@/lib/query";
import { revalidatePath } from "next/cache";
import { recordAudit } from "../services/audit.service";
import { listAllAuthUsers } from "../services/users.service";
import { getVolunteersSchema, updateVolunteerStatusSchema } from "../validators/volunteer.schema";

export const getVolunteerRequestsAction = createSafeAction(
  { schema: getVolunteersSchema, role: "admin" },
  async ({ page, limit, search, status }, { adminClient: supabaseAdmin }) => {
    const from = (page - 1) * limit;
    const to = from + limit - 1;
    // Emails live in auth, so a search filters after mapping and pages in memory.
    const term = sanitizeSearch(search)?.toLowerCase();

    // 1. Fetch volunteers with their associated event
    let query = supabaseAdmin
      .from("event_volunteers")
      .select(
        `
        id,
        user_id,
        status,
        created_at,
        event_id,
        events (
          name
        )
      `,
        { count: "exact" },
      )
      .order("created_at", { ascending: false });
    if (status) query = query.eq("status", status);
    const { data: volunteers, count, error } = await (term ? query : query.range(from, to));

    if (error) {
      console.error("[VolunteerAction] Fetch error:", error);
      throw error;
    }

    // 2. Fetch users from auth to map emails
    const users = await listAllAuthUsers(supabaseAdmin);

    // 3. Map the data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const mappedData = (volunteers || []).map((v: any) => {
      const user = users.find((u) => u.id === v.user_id);
      return {
        id: v.id,
        userId: v.user_id,
        userEmail: user?.email || "Unknown User",
        eventId: v.event_id,
        eventTitle: v.events?.name || "Unknown Event",
        status: v.status,
        createdAt: v.created_at,
      };
    });

    if (term) {
      const matches = mappedData.filter(
        (v) =>
          v.userEmail.toLowerCase().includes(term) || v.eventTitle.toLowerCase().includes(term),
      );
      return { data: matches.slice(from, to + 1), count: matches.length };
    }

    return { data: mappedData, count };
  },
);

export const updateVolunteerStatusAction = createSafeAction(
  { schema: updateVolunteerStatusSchema, role: "admin" },
  async ({ id, newStatus }, { adminClient: supabaseAdmin, user }) => {
    const { error } = await supabaseAdmin
      .from("event_volunteers")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      console.error("[VolunteerAction] Update error:", error);
      throw error;
    }

    await recordAudit(user!.id, "UPDATE_STATUS", "event_volunteers", id, { status: newStatus });

    revalidatePath("/admin/volunteers");
    return true;
  },
);
