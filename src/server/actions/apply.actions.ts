"use server";

import { createSafeAction } from "@/shared/lib/safe-action";
import { revalidatePath } from "next/cache";
import { recordAudit } from "../services/audit.service";
import { UserFacingError } from "../errors";
import { notifyStaff } from "@/lib/email/notify";
import {
  submitStudentApplicationSchema,
  updateApplicationStatusSchema,
} from "../validators/apply.schema";

export const submitStudentApplicationAction = createSafeAction(
  {
    schema: submitStudentApplicationSchema,
    role: "public",
    rateLimit: { key: "apply", limit: 5, window: "1h" },
  },
  async (
    { firstName, lastName, email, phone, educationLevel, essay },
    { adminClient: supabaseAdmin },
  ) => {
    const { error } = await supabaseAdmin.from("student_applications").insert({
      first_name: firstName,
      last_name: lastName,
      email: email,
      phone: phone,
      education_level: educationLevel,
      essay: essay,
      status: "pending",
    });

    if (error) {
      console.error("[ApplicationAction] Insert Error:", error);
      throw new UserFacingError("Failed to submit application. Please try again.");
    }

    await notifyStaff("New student application", [
      `${firstName} ${lastName} applied.`,
      "Review it under Admin > Applications.",
    ]);
    return true;
  },
);

export const updateApplicationStatusAction = createSafeAction(
  { schema: updateApplicationStatusSchema, role: "admin" },
  async ({ id, newStatus }, { adminClient: supabaseAdmin, user }) => {
    const { error } = await supabaseAdmin
      .from("student_applications")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      throw error;
    }

    await recordAudit(user!.id, "UPDATE_STATUS", "student_applications", id, { status: newStatus });

    revalidatePath("/admin/applications");
    return true;
  },
);
