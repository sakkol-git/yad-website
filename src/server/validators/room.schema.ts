import { z } from "zod";
import { photoListField } from "./media.schema";
import { PHOTO_LIMITS } from "@/shared/constants/media";

export const roomDataSchema = z.object({
  name: z.string().trim().min(1, "Room name is required").max(100),
  capacity: z.coerce.number().int().min(1).max(20),
  status: z.enum(["Available", "Occupied", "Maintenance"]),
  photos: photoListField(PHOTO_LIMITS.room),
});

export const updateRoomSchema = z.object({ id: z.string().uuid(), data: roomDataSchema });
