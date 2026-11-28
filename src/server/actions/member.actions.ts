"use server";

import { createSafeAction } from "@/shared/lib/safe-action";
import { revalidatePath, updateTag } from "next/cache";
import { recordAudit } from "../services/audit.service";
import { CACHE_TAGS } from "@/server/cache-tags";
import { membersService } from "../services/members.service";
import { planPhotos, saveWithMedia } from "../media/apply";
import { deleteImages } from "../media/storage";
import { readPhotos } from "../validators/media.schema";
import { UserFacingError } from "../errors";
import {
  getMembersSchema,
  memberDataSchema,
  updateMemberSchema,
  deleteMemberSchema,
} from "../validators/member.schema";

const csvToArray = (csv?: string) =>
  csv
    ? csv
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : undefined;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractProfileData(rawData: any) {
  return {
    biography: rawData.biography || undefined,
    khmerBiography: rawData.khmer_biography || undefined,
    quote: rawData.quote || undefined,
    vision: rawData.vision || undefined,
    education: csvToArray(rawData.education),
    experience: csvToArray(rawData.experience),
    achievements: csvToArray(rawData.achievements),
    socialLinks: {
      linkedin: rawData.linkedin || undefined,
      twitter: rawData.twitter || undefined,
      facebook: rawData.facebook || undefined,
      github: rawData.github || undefined,
    },
  };
}

export const getMembers = createSafeAction(
  { schema: getMembersSchema, role: "manager" },
  async ({ page, limit, search, role, status }, { sessionClient }) => {
    const { data, count } = await membersService.getMembers(sessionClient, {
      page,
      limit,
      search,
      role,
      status,
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return { data: data as any[], count };
  },
);

export const createMember = createSafeAction(
  { schema: memberDataSchema, role: "manager" },
  async (parsedData, { sessionClient, adminClient, user }) => {
    const profile = extractProfileData(parsedData);
    const photos = await planPhotos(adminClient, parsedData.photos, [], "member", user!.id);

    const randomSuffix = Math.random().toString(36).substring(2, 6);
    const slug = `${parsedData.first_name}-${parsedData.last_name}-${randomSuffix}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const dataToSubmit = {
      first_name: parsedData.first_name,
      last_name: parsedData.last_name,
      email: parsedData.email || null,
      slug: slug,
      type: parsedData.type,
      status: parsedData.status,
      bio: parsedData.bio || null,
      // The first photo is the profile photo shown on member cards.
      avatar_url: photos.value[0]?.url ?? null,
      photos: photos.value,
      role: parsedData.role || null,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      profile: profile as any,
    };

    const created = await saveWithMedia([photos], () =>
      membersService.create(sessionClient, dataToSubmit),
    );
    await recordAudit(user!.id, "CREATE", "members", created.id);
    revalidatePath("/admin/members");
    updateTag(CACHE_TAGS.members);
    revalidatePath("/about/team/[slug]", "page");
    revalidatePath("/about/governance/[slug]", "page");
    revalidatePath("/", "layout");
    return true;
  },
);

export const updateMember = createSafeAction(
  { schema: updateMemberSchema, role: "manager" },
  async ({ id, data: parsedData }, { sessionClient, adminClient, user }) => {
    const profile = extractProfileData(parsedData);
    const { data: current } = await adminClient
      .from("members")
      .select("photos")
      .eq("id", id)
      .maybeSingle();
    if (!current) throw new UserFacingError("This member no longer exists.");
    const photos = await planPhotos(
      adminClient,
      parsedData.photos,
      readPhotos(current.photos),
      "member",
      user!.id,
    );

    const dataToSubmit = {
      first_name: parsedData.first_name,
      last_name: parsedData.last_name,
      email: parsedData.email || null,
      type: parsedData.type,
      status: parsedData.status,
      bio: parsedData.bio || null,
      avatar_url: photos.value[0]?.url ?? null,
      photos: photos.value,
      role: parsedData.role || null,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      profile: profile as any,
    };

    await saveWithMedia([photos], () => membersService.update(sessionClient, id, dataToSubmit));
    await recordAudit(user!.id, "UPDATE", "members", id);
    revalidatePath("/admin/members");
    updateTag(CACHE_TAGS.members);
    revalidatePath("/about/team/[slug]", "page");
    revalidatePath("/about/governance/[slug]", "page");
    revalidatePath("/", "layout");
    return true;
  },
);

export const deleteMember = createSafeAction(
  { schema: deleteMemberSchema, role: "manager" },
  async ({ id }, { sessionClient, adminClient, user }) => {
    const { data: current } = await adminClient
      .from("members")
      .select("photos, avatar_url")
      .eq("id", id)
      .maybeSingle();
    await membersService.delete(sessionClient, id);
    await deleteImages(adminClient, [
      current?.avatar_url,
      ...readPhotos(current?.photos).map((p) => p.url),
    ]);
    await recordAudit(user!.id, "DELETE", "members", id);
    updateTag(CACHE_TAGS.members);
    revalidatePath("/admin/members");
    return true;
  },
);
