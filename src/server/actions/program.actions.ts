"use server";

import { createSafeAction } from "@/shared/lib/safe-action";
import { revalidatePath } from "next/cache";
import {
  getProgramsSchema,
  programDataSchema,
  updateProgramSchema,
  deleteProgramSchema,
} from "../validators/program.schema";
import { z } from "zod";
import { sanitizeSearch } from "@/lib/query";
import { recordAudit } from "../services/audit.service";
import { planImage, saveWithMedia } from "../media/apply";
import { deleteImages } from "../media/storage";
import { UserFacingError } from "../errors";

export type ProgramFormData = z.input<typeof programDataSchema>;

export const getProgramsAction = createSafeAction(
  { schema: getProgramsSchema, role: "manager" },
  async ({ page, limit, search, status }, { adminClient: supabaseAdmin }) => {
    let query = supabaseAdmin
      .from("programs")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false });

    const term = sanitizeSearch(search);
    if (term) {
      query = query.ilike("title", `%${term}%`);
    }
    if (status) {
      query = query.eq("status", status);
    }

    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data, count, error } = await query.range(from, to);

    if (error) {
      throw error;
    }

    return { data, count };
  },
);

export const createProgramAction = createSafeAction(
  { schema: programDataSchema, role: "manager" },
  async ({ image, ...data }, { adminClient: supabaseAdmin, user }) => {
    const imagePlan = await planImage(supabaseAdmin, image, null, "program", user!.id);
    const created = await saveWithMedia([imagePlan], async () => {
      const { data: row, error } = await supabaseAdmin
        .from("programs")
        .insert({ ...data, image_url: imagePlan.value })
        .select("id")
        .single();
      if (error) throw error;
      return row;
    });

    await recordAudit(user!.id, "CREATE", "programs", created.id);
    revalidatePath("/admin/programs");
    revalidatePath("/");
    revalidatePath("/programs");
    return true;
  },
);

export const updateProgramAction = createSafeAction(
  { schema: updateProgramSchema, role: "manager" },
  async ({ id, data: { image, ...data } }, { adminClient: supabaseAdmin, user }) => {
    const { data: current } = await supabaseAdmin
      .from("programs")
      .select("image_url")
      .eq("id", id)
      .maybeSingle();
    if (!current) throw new UserFacingError("This program no longer exists.");
    const imagePlan = await planImage(supabaseAdmin, image, current.image_url, "program", user!.id);
    await saveWithMedia([imagePlan], async () => {
      const { error } = await supabaseAdmin
        .from("programs")
        .update({ ...data, image_url: imagePlan.value })
        .eq("id", id);
      if (error) throw error;
    });

    await recordAudit(user!.id, "UPDATE", "programs", id);
    revalidatePath("/admin/programs");
    revalidatePath("/");
    revalidatePath("/programs");
    return true;
  },
);

export const deleteProgramAction = createSafeAction(
  { schema: deleteProgramSchema, role: "manager" },
  async ({ id }, { adminClient: supabaseAdmin, user }) => {
    const { data: current } = await supabaseAdmin
      .from("programs")
      .select("image_url")
      .eq("id", id)
      .maybeSingle();
    const { error } = await supabaseAdmin.from("programs").delete().eq("id", id);

    if (error) {
      throw error;
    }
    await deleteImages(supabaseAdmin, [current?.image_url]);

    await recordAudit(user!.id, "DELETE", "programs", id);
    revalidatePath("/admin/programs");
    revalidatePath("/");
    revalidatePath("/programs");
    return true;
  },
);
