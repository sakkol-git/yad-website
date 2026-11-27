import { methodGroup } from "@/shared/constants/payment-methods";

interface DonationRow {
  amount: number | string;
  status: string;
  method: string | null;
  created_at: string;
}

/** Totals for the admin donations page. Revenue counts completed gifts only. */
export function summarizeDonations(rows: DonationRow[], now = new Date()) {
  const metrics = {
    total: rows.length,
    pendingCount: 0,
    completedCount: 0,
    failedCount: 0,
    cardRevenue: 0,
    khqrRevenue: 0,
    monthlyRevenue: 0,
  };

  for (const row of rows) {
    if (row.status === "Pending Payment" || row.status === "Processing") metrics.pendingCount++;
    if (row.status === "Failed") metrics.failedCount++;
    if (row.status !== "Completed") continue;

    const amount = Number(row.amount);
    metrics.completedCount++;
    const group = methodGroup(row.method);
    if (group === "card") metrics.cardRevenue += amount;
    if (group === "khqr") metrics.khqrRevenue += amount;

    const date = new Date(row.created_at);
    if (
      date.getUTCFullYear() === now.getUTCFullYear() &&
      date.getUTCMonth() === now.getUTCMonth()
    ) {
      metrics.monthlyRevenue += amount;
    }
  }
  return metrics;
}
