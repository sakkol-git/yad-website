import { createAdminClient } from "@/shared/lib/supabase/admin";
import { logger } from "@/lib/logger";

/**
 * Records who changed what. Uses the service role so no caller can be silently
 * blocked by RLS. Never throws: a failed audit write must not undo the action.
 */
export async function recordAudit(
  userId: string | null,
  action: string,
  entity: string,
  recordId: string,
  changes: Record<string, unknown> = {},
): Promise<void> {
  try {
    const { error } = await createAdminClient()
      .from("audit_logs")
      .insert({
        user_id: userId,
        action,
        entity,
        changes: JSON.parse(JSON.stringify({ recordId, ...changes })),
      });
    if (error) logger.error("Failed to write audit log", error, { action, entity });
  } catch (error) {
    logger.error("Failed to write audit log", error, { action, entity });
  }
}
