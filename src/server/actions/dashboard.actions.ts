"use server";

import { z } from "zod";
import { createSafeAction } from "@/shared/lib/safe-action";
import { usersService } from "../services/users.service";
import { summarizeDonations } from "../services/donation-metrics";
import { getCurrentRole } from "../permissions";

export const getDashboardMetrics = createSafeAction(
  { role: "manager", schema: z.object({}) },
  async (_, { adminClient: supabase, sessionClient }) => {
    const [members, programs, donations, homestays, recent] = await Promise.all([
      supabase.from("members").select("*", { count: "exact", head: true }).eq("status", "Active"),
      supabase.from("programs").select("*", { count: "exact", head: true }).eq("status", "Active"),
      supabase.from("donations").select("amount, status, method, created_at"),
      supabase
        .from("bookings")
        .select("*", { count: "exact", head: true })
        .in("status", ["Inquiry", "Pending Confirmation"]),
      supabase
        .from("donations")
        .select("id, amount, method, created_at, donor_name, status")
        .order("created_at", { ascending: false })
        .limit(3),
    ]);
    const failed = [members, programs, donations, homestays, recent].find((r) => r.error);
    if (failed?.error) throw failed.error;

    // Account emails are for administrators only.
    const isAdmin = (await getCurrentRole(sessionClient)) === "admin";
    const users = isAdmin ? (await usersService.getAllUsersWithRoles(supabase, 1, 2)).data : [];

    return {
      metrics: {
        totalMembers: members.count ?? 0,
        activePrograms: programs.count ?? 0,
        monthlyDonations: summarizeDonations(donations.data ?? []).monthlyRevenue,
        pendingHomestays: homestays.count ?? 0,
      },
      recentActivities: { users, donations: recent.data ?? [] },
    };
  },
);
