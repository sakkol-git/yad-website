/* eslint-disable @typescript-eslint/no-explicit-any -- generic HOF over arbitrary Zod schemas and action signatures */
import { z } from "zod";
import { createClient } from "@/shared/lib/supabase/server";
import { createAdminClient } from "@/shared/lib/supabase/admin";
import { requireAdmin, requireAuth, requireAdminOrManager } from "@/server/permissions";
import { SupabaseClient, User } from "@supabase/supabase-js";
import { headers } from "next/headers";
import { getClientIp, rateLimitByIP } from "@/lib/rateLimit";
import { toUserMessage } from "@/server/errors";
import { logger } from "@/lib/logger";

export type ActionState<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

export type RoleRequirement = "public" | "authenticated" | "admin" | "manager";

interface SafeActionConfig<T extends z.ZodType<any, any>> {
  schema?: T;
  role?: RoleRequirement;
  /** Per-IP rate limit, e.g. { key: "donate", limit: 10, window: "10m" } */
  rateLimit?: { key: string; limit: number; window: string };
}

export interface ActionContext {
  sessionClient: SupabaseClient;
  adminClient: SupabaseClient;
  user: User | null;
}

/**
 * createSafeAction: A Higher-Order Function for Next.js Server Actions.
 * - Parses input (either raw objects or FormData) against a Zod schema.
 * - Enforces role-based access control.
 * - Injects Supabase clients and the authenticated user into the handler.
 */
export function createSafeAction<T extends z.ZodType<any, any>, R>(
  config: SafeActionConfig<T>,
  handler: (parsedInput: z.infer<T>, ctx: ActionContext) => Promise<R>,
) {
  // We return a function that matches standard Action signatures.
  // It handles both standard React useActionState (prevState, formData) and direct invocations (input).
  return async (arg1: any, arg2?: any): Promise<ActionState<R>> => {
    try {
      if (config.rateLimit) {
        const ip = getClientIp(await headers());
        const { success } = await rateLimitByIP(
          `${config.rateLimit.key}:${ip}`,
          config.rateLimit.limit,
          config.rateLimit.window,
        );
        if (!success) {
          return { success: false, error: "Too many requests. Please try again later." };
        }
      }

      let input: any = arg1;

      // Handle React useFormState/useActionState signature: (prevState, formData)
      if (arg2 instanceof FormData) {
        input = arg2;
      }

      let parsedInput: z.infer<T> = input;

      // 1. Validate Schema
      if (config.schema) {
        if (input instanceof FormData) {
          const obj = Object.fromEntries(input.entries());
          const result = config.schema.safeParse(obj);
          if (!result.success) {
            const firstError = result.error.issues[0]?.message || "Validation failed";
            return { success: false, error: firstError };
          }
          parsedInput = result.data;
        } else {
          const result = config.schema.safeParse(input);
          if (!result.success) {
            const firstError = result.error.issues[0]?.message || "Validation failed";
            return { success: false, error: firstError };
          }
          parsedInput = result.data;
        }
      }

      // 2. Auth & Context
      const sessionClient = await createClient();
      let user: User | null = null;

      if (config.role && config.role !== "public") {
        if (config.role === "admin") {
          user = await requireAdmin(sessionClient);
        } else if (config.role === "manager") {
          user = await requireAdminOrManager(sessionClient);
        } else if (config.role === "authenticated") {
          user = await requireAuth(sessionClient);
        }
      } else {
        const { data } = await sessionClient.auth.getUser();
        user = data?.user || null;
      }

      const adminClient = createAdminClient();
      const ctx: ActionContext = { sessionClient, adminClient, user };

      // 3. Execute Handler
      const data = await handler(parsedInput, ctx);
      return { success: true, data };
    } catch (error: any) {
      const isExpected = error?.name === "PermissionsError" || error?.name === "UserFacingError";
      if (!isExpected) logger.error("[SafeAction] Unexpected error", error);
      // Only messages written for users are passed through; DB/internal text is not.
      return { success: false, error: toUserMessage(error) };
    }
  };
}
