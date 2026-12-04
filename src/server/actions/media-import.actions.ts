"use server";

import { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";
import { revalidatePath, updateTag } from "next/cache";
import { createSafeAction } from "@/shared/lib/safe-action";
import { MEDIA_KINDS } from "@/shared/constants/media";
import { CACHE_TAGS } from "../cache-tags";
import { toUserMessage } from "../errors";
import { recordAudit } from "../services/audit.service";
import { fetchLinkedImage } from "../media/legacy";
import { processImage } from "../media/process";
import { discardNewImages, mediaPathFromUrl, registerAsset, storeImage } from "../media/storage";
import { readPhotos } from "../validators/media.schema";

export interface LinkedImage {
  area: "Members" | "Donors" | "Partners" | "Events" | "Programs";
  id: string;
  name: string;
  url: string;
}

const isLinked = (url: string | null | undefined): url is string => !!url && !mediaPathFromUrl(url);

/** Every image still shown from another website instead of our own storage. */
export async function findLinkedImages(admin: SupabaseClient): Promise<LinkedImage[]> {
  const [members, donors, partners, events, programs] = await Promise.all([
    admin.from("members").select("id, first_name, last_name, photos, avatar_url"),
    admin.from("donors").select("id, name, avatar_url"),
    admin.from("partners").select("id, name, logo_url"),
    admin.from("events").select("id, name, image_url"),
    admin.from("programs").select("id, title, image_url"),
  ]);
  const failed = [members, donors, partners, events, programs].find((r) => r.error);
  if (failed?.error) throw failed.error;

  const found: LinkedImage[] = [];
  for (const m of members.data ?? []) {
    const name = `${m.first_name} ${m.last_name}`.trim();
    const photos = readPhotos(m.photos);
    const urls = photos.length ? photos.map((p) => p.url) : [m.avatar_url];
    for (const url of urls) if (isLinked(url)) found.push({ area: "Members", id: m.id, name, url });
  }
  for (const d of donors.data ?? [])
    if (isLinked(d.avatar_url))
      found.push({ area: "Donors", id: d.id, name: d.name, url: d.avatar_url });
  for (const p of partners.data ?? [])
    if (isLinked(p.logo_url))
      found.push({ area: "Partners", id: p.id, name: p.name, url: p.logo_url });
  for (const e of events.data ?? [])
    if (isLinked(e.image_url))
      found.push({ area: "Events", id: e.id, name: e.name, url: e.image_url });
  for (const g of programs.data ?? [])
    if (isLinked(g.image_url))
      found.push({ area: "Programs", id: g.id, name: g.title, url: g.image_url });
  return found;
}

const KIND = {
  Members: "member",
  Donors: "donor",
  Partners: "partner",
  Events: "event",
  Programs: "program",
} as const;

async function replaceLink(
  admin: SupabaseClient,
  item: LinkedImage,
  image: { url: string; width: number; height: number },
) {
  const newUrl = image.url;
  if (item.area === "Members") {
    const { data, error } = await admin
      .from("members")
      .select("photos, avatar_url")
      .eq("id", item.id)
      .single();
    if (error) throw error;
    const photos = readPhotos(data.photos);
    const list = photos.length ? photos : [{ url: data.avatar_url ?? "", alt: "" }];
    const next = list.map((p) => (p.url === item.url ? { ...p, ...image } : p));
    const { error: updateError } = await admin
      .from("members")
      .update({ photos: next, avatar_url: next[0]?.url ?? null })
      .eq("id", item.id);
    if (updateError) throw updateError;
    return;
  }
  const target = {
    Donors: ["donors", "avatar_url"],
    Partners: ["partners", "logo_url"],
    Events: ["events", "image_url"],
    Programs: ["programs", "image_url"],
  } as const;
  const [table, column] = target[item.area];
  // Only replaces the link if it hasn't changed since it was found.
  const { error } = await admin
    .from(table)
    .update({ [column]: newUrl })
    .eq("id", item.id)
    .eq(column, item.url);
  if (error) throw error;
}

export interface ImportResult extends LinkedImage {
  ok: boolean;
  message: string;
}

/**
 * Copies every linked image into our storage (processed like an upload: upright, resized, location
 * data removed) and points the record at the copy. Images that can't be fetched are listed so staff
 * can upload them by hand. Safe to run again: copied images are no longer "linked".
 */
export const importLinkedImagesAction = createSafeAction(
  {
    schema: z.object({}),
    role: "admin",
    rateLimit: { key: "media-import", limit: 5, window: "10m" },
  },
  async (_, { adminClient, user }) => {
    const items = await findLinkedImages(adminClient);
    const results: ImportResult[] = [];
    for (const item of items) {
      try {
        const bytes = await fetchLinkedImage(item.url);
        const kind = KIND[item.area];
        const { buffer, width, height } = await processImage(bytes, MEDIA_KINDS[kind].preset);
        const stored = await storeImage(adminClient, kind, buffer);
        await registerAsset(adminClient, {
          ...stored,
          width,
          height,
          userId: user!.id,
          name: item.name,
          category: kind,
        });
        try {
          await replaceLink(adminClient, item, { url: stored.url, width, height });
        } catch (error) {
          await discardNewImages(adminClient, [stored.url]);
          throw error;
        }
        results.push({ ...item, ok: true, message: "Copied" });
      } catch (error) {
        results.push({
          ...item,
          ok: false,
          message: toUserMessage(error, "Couldn't copy this image."),
        });
      }
    }
    const copied = results.filter((r) => r.ok).length;
    await recordAudit(user!.id, "IMPORT_LINKED_IMAGES", "media", "all", {
      copied,
      failed: results.length - copied,
    });
    for (const tag of [
      CACHE_TAGS.members,
      CACHE_TAGS.donors,
      CACHE_TAGS.partners,
      CACHE_TAGS.events,
    ]) {
      updateTag(tag);
    }
    revalidatePath("/admin/media");
    revalidatePath("/", "layout");
    return results;
  },
);
