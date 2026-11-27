"use server";

import { revalidatePath } from "next/cache";
import { createSafeAction } from "@/shared/lib/safe-action";
import { recordAudit } from "../services/audit.service";
import { roomDataSchema, updateRoomSchema } from "../validators/room.schema";

export const createRoomAction = createSafeAction(
  { schema: roomDataSchema, role: "admin" },
  async (data, { adminClient, user }) => {
    const { data: room, error } = await adminClient
      .from("rooms")
      .insert(data)
      .select("id")
      .single();
    if (error) throw error;
    await recordAudit(user!.id, "CREATE", "rooms", room.id);
    revalidatePath("/admin/homestays");
    return true;
  },
);

export const updateRoomAction = createSafeAction(
  { schema: updateRoomSchema, role: "admin" },
  async ({ id, data }, { adminClient, user }) => {
    const { error } = await adminClient.from("rooms").update(data).eq("id", id);
    if (error) throw error;
    await recordAudit(user!.id, "UPDATE", "rooms", id);
    revalidatePath("/admin/homestays");
    return true;
  },
);
