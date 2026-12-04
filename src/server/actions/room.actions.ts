"use server";

import { revalidatePath } from "next/cache";
import { createSafeAction } from "@/shared/lib/safe-action";
import { recordAudit } from "../services/audit.service";
import { roomDataSchema, updateRoomSchema } from "../validators/room.schema";
import { planPhotos, saveWithMedia } from "../media/apply";
import { readPhotos } from "../validators/media.schema";
import { UserFacingError } from "../errors";

export const createRoomAction = createSafeAction(
  { schema: roomDataSchema, role: "admin" },
  async ({ photos, ...data }, { adminClient, sessionClient, user }) => {
    const media = { admin: adminClient, session: sessionClient, userId: user!.id };
    const photoPlan = await planPhotos(media, photos, [], "room", data.name);
    const room = await saveWithMedia([photoPlan], async () => {
      const { data: row, error } = await adminClient
        .from("rooms")
        .insert({ ...data, photos: photoPlan.value })
        .select("id")
        .single();
      if (error) throw error;
      return row;
    });
    await recordAudit(user!.id, "CREATE", "rooms", room.id);
    revalidatePath("/admin/homestays");
    return true;
  },
);

export const updateRoomAction = createSafeAction(
  { schema: updateRoomSchema, role: "admin" },
  async ({ id, data: { photos, ...data } }, { adminClient, sessionClient, user }) => {
    const { data: current } = await adminClient
      .from("rooms")
      .select("photos")
      .eq("id", id)
      .maybeSingle();
    if (!current) throw new UserFacingError("This room no longer exists.");
    const media = { admin: adminClient, session: sessionClient, userId: user!.id };
    const photoPlan = await planPhotos(
      media,
      photos,
      readPhotos(current.photos),
      "room",
      data.name,
    );
    await saveWithMedia([photoPlan], async () => {
      const { error } = await adminClient
        .from("rooms")
        .update({ ...data, photos: photoPlan.value })
        .eq("id", id);
      if (error) throw error;
    });
    await recordAudit(user!.id, "UPDATE", "rooms", id);
    revalidatePath("/admin/homestays");
    return true;
  },
);
