"use server";

import { z } from "zod";
import { createSafeAction } from "@/shared/lib/safe-action";
import { usersService } from "../services/users.service";
import { summarizeDonations } from "../services/donation-metrics";
import { getAttentionCounts } from "../services/attention.service";
import { getCurrentRole } from "../permissions";
import { logger } from "@/lib/logger";

export interface DashboardActivity {
  kind: "user" | "donation";
  id: string;
  at: string;
  email?: string;
  role?: string;
  amount?: number;
  currency?: string;
  donorName?: string | null;
  method?: string | null;
}

export const getDashboardMetrics = createSafeAction(
  { role: "manager", schema: z.object({}) },
  async (_, { adminClient: supabase, sessionClient }) => {
    const role = (await getCurrentRole(sessionClient)) ?? "manager";
    const isAdmin = role === "admin";

    const [members, programs, donations, recent, attention] = await Promise.all([
      supabase.from("members").select("*", { count: "exact", head: true }).eq("status", "Active"),
      supabase.from("programs").select("*", { count: "exact", head: true }).eq("status", "Active"),
      supabase.from("donations").select("amount, status, method, created_at"),
      supabase.from("donations").select("*").order("created_at", { ascending: false }).limit(5),
      // The queue is shown as unavailable if counting fails; the rest of the dashboard still loads.
      getAttentionCounts(supabase, role).catch((error: unknown) => {
        logger.warn("Dashboard queue counts could not be loaded", { error: String(error) });
        return null;
      }),
    ]);
    const failed = [members, programs, donations, recent].find((r) => r.error);
    if (failed?.error) throw failed.error;

    // Account emails are for administrators only.
    const users = isAdmin ? (await usersService.getAllUsersWithRoles(supabase, 1, 3)).data : [];

    const activity: DashboardActivity[] = [
      ...users.map((user) => ({
        kind: "user" as const,
        id: user.id,
        at: user.created_at,
        email: user.email,
        role: user.role,
      })),
      ...(recent.data ?? []).map((donation) => ({
        kind: "donation" as const,
        id: donation.id,
        at: donation.created_at,
        amount: Number(donation.amount),
        currency: donation.currency ?? "USD",
        donorName: donation.donor_name,
        method: donation.method,
      })),
    ]
      .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
      .slice(0, 6);

    return {
      role,
      metrics: {
        activeMembers: members.count ?? 0,
        activePrograms: programs.count ?? 0,
        receivedThisMonth: summarizeDonations(donations.data ?? []).monthlyRevenue,
      },
      attention,
      activity,
    };
  },
);
