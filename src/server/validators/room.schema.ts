import { z } from "zod";

export const roomDataSchema = z.object({
  name: z.string().trim().min(1, "Room name is required").max(100),
  capacity: z.coerce.number().int().min(1).max(20),
  status: z.enum(["Available", "Occupied", "Maintenance"]),
});

export const updateRoomSchema = z.object({ id: z.string().uuid(), data: roomDataSchema });
