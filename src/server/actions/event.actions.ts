"use server";

import { createSafeAction } from "@/shared/lib/safe-action";
import { revalidatePath, updateTag } from "next/cache";
import { recordAudit } from "../services/audit.service";
import { CACHE_TAGS } from "@/server/cache-tags";
import { eventsService } from "../services/events.service";
import { planImage, saveWithMedia } from "../media/apply";
import { deleteImages } from "../media/storage";
import { UserFacingError } from "../errors";
import { z } from "zod";
import {
  getEventsSchema,
  eventDataSchema,
  updateEventSchema,
  deleteEventSchema,
} from "../validators/event.schema";

export const getEventStats = createSafeAction(
  { schema: z.object({}), role: "manager" },
  async (_, { sessionClient }) => {
    return await eventsService.getEventStats(sessionClient);
  },
);

export const getEvents = createSafeAction(
  { schema: getEventsSchema, role: "manager" },
  async ({ page, limit, search, status }, { sessionClient }) => {
    const { data, count } = await eventsService.getEvents(sessionClient, {
      page,
      limit,
      search,
      status,
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return { data: data as any[], count };
  },
);

export const createEvent = createSafeAction(
  { schema: eventDataSchema, role: "manager" },
  async (parsedData, { sessionClient, adminClient, user }) => {
    const image = await planImage(adminClient, parsedData.image, null, "event", user!.id);
    const dataToSubmit = {
      name: parsedData.name,
      description: parsedData.description || null,
      venue: parsedData.venue || null,
      capacity: parsedData.capacity || null,
      status: parsedData.status,
      image_url: image.value,
      image_alt: image.value ? parsedData.image_alt || null : null,
    };

    const created = await saveWithMedia([image], () =>
      eventsService.create(sessionClient, dataToSubmit),
    );
    await recordAudit(user!.id, "CREATE", "events", created.id);
    revalidatePath("/admin/events");
    updateTag(CACHE_TAGS.events);
    updateTag(CACHE_TAGS.impact);
    return true;
  },
);

export const updateEvent = createSafeAction(
  { schema: updateEventSchema, role: "manager" },
  async ({ id, data: parsedData }, { sessionClient, adminClient, user }) => {
    const { data: current } = await adminClient
      .from("events")
      .select("image_url")
      .eq("id", id)
      .maybeSingle();
    if (!current) throw new UserFacingError("This event no longer exists.");
    const image = await planImage(
      adminClient,
      parsedData.image,
      current.image_url,
      "event",
      user!.id,
    );
    const dataToSubmit = {
      name: parsedData.name,
      description: parsedData.description || null,
      venue: parsedData.venue || null,
      capacity: parsedData.capacity || null,
      status: parsedData.status,
      image_url: image.value,
      image_alt: image.value ? parsedData.image_alt || null : null,
    };

    await saveWithMedia([image], () => eventsService.update(sessionClient, id, dataToSubmit));
    await recordAudit(user!.id, "UPDATE", "events", id);
    revalidatePath("/admin/events");
    updateTag(CACHE_TAGS.events);
    updateTag(CACHE_TAGS.impact);
    return true;
  },
);

export const deleteEvent = createSafeAction(
  { schema: deleteEventSchema, role: "manager" },
  async ({ id }, { sessionClient, adminClient }) => {
    const { data: current } = await adminClient
      .from("events")
      .select("image_url")
      .eq("id", id)
      .maybeSingle();
    await eventsService.delete(sessionClient, id);
    await deleteImages(adminClient, [current?.image_url]);
    revalidatePath("/admin/events");
    updateTag(CACHE_TAGS.events);
    updateTag(CACHE_TAGS.impact);
    return true;
  },
);
