"use server";

import { createSafeAction } from "@/shared/lib/safe-action";
import { revalidatePath, updateTag } from "next/cache";
import { recordAudit } from "../services/audit.service";
import { CACHE_TAGS } from "@/server/cache-tags";
import { eventsService } from "../services/events.service";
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
  async (parsedData, { sessionClient, user }) => {
    const dataToSubmit = {
      name: parsedData.name,
      description: parsedData.description || null,
      venue: parsedData.venue || null,
      capacity: parsedData.capacity || null,
      status: parsedData.status,
    };

    const created = await eventsService.create(sessionClient, dataToSubmit);
    await recordAudit(user!.id, "CREATE", "events", created.id);
    revalidatePath("/admin/events");
    updateTag(CACHE_TAGS.events);
    updateTag(CACHE_TAGS.impact);
    return true;
  },
);

export const updateEvent = createSafeAction(
  { schema: updateEventSchema, role: "manager" },
  async ({ id, data: parsedData }, { sessionClient, user }) => {
    const dataToSubmit = {
      name: parsedData.name,
      description: parsedData.description || null,
      venue: parsedData.venue || null,
      capacity: parsedData.capacity || null,
      status: parsedData.status,
    };

    await eventsService.update(sessionClient, id, dataToSubmit);
    await recordAudit(user!.id, "UPDATE", "events", id);
    revalidatePath("/admin/events");
    updateTag(CACHE_TAGS.events);
    updateTag(CACHE_TAGS.impact);
    return true;
  },
);

export const deleteEvent = createSafeAction(
  { schema: deleteEventSchema, role: "manager" },
  async ({ id }, { sessionClient }) => {
    await eventsService.delete(sessionClient, id);
    revalidatePath("/admin/events");
    updateTag(CACHE_TAGS.events);
    updateTag(CACHE_TAGS.impact);
    return true;
  },
);
