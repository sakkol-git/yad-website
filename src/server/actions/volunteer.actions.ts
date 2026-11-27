"use server";

import { createSafeAction } from "@/shared/lib/safe-action";
import { revalidatePath } from "next/cache";
import { recordAudit } from "../services/audit.service";
import { listAllAuthUsers } from "../services/users.service";
import { getVolunteersSchema, updateVolunteerStatusSchema } from "../validators/volunteer.schema";

export const getVolunteerRequestsAction = createSafeAction(
  { schema: getVolunteersSchema, role: "admin" },
  async ({ page, limit }, { adminClient: supabaseAdmin }) => {
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    // 1. Fetch volunteers with their associated event
    const {
      data: volunteers,
      count,
      error,
    } = await supabaseAdmin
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
      .order("created_at", { ascending: false })
      .range(from, to);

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
