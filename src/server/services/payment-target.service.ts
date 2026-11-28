/**
 * Server-only read of what is being paid for.
 *
 * Deliberately NOT a "use server" module: it must never be callable from the
 * browser. The result is rendered on pages reachable by anyone holding the link,
 * so personal data is masked here.
 */
import { createAdminClient } from "@/shared/lib/supabase/admin";
import { logger } from "@/lib/logger";
import { maskEmail, maskName } from "@/lib/payments/mask";

export type PaymentType = "donation" | "booking";

export interface GenericPaymentDetails {
  id: string;
  /** Masked, e.g. "Jane D." */
  name: string;
  /** Masked, e.g. "j***@example.com" */
  email: string;
  amount: number;
  description: string;
  status: string;
  type: PaymentType;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function getPaymentTarget(
  id: string,
  type: PaymentType,
): Promise<{ success: true; data: GenericPaymentDetails } | { success: false }> {
  if (!UUID.test(id) || (type !== "donation" && type !== "booking")) return { success: false };

  try {
    const admin = createAdminClient();

    if (type === "donation") {
      const { data, error } = await admin
        .from("donations")
        .select("id, donor_name, email, amount, status")
        .eq("id", id)
        .single();
      if (error || !data) throw error ?? new Error("Donation not found");

      return {
        success: true,
        data: {
          id: data.id,
          name: maskName(data.donor_name) || "Anonymous Donor",
          email: maskEmail(data.email),
          amount: Number(data.amount),
          description: "Donation to YAD Cambodia",
          status: data.status,
          type,
        },
      };
    }

    const { data, error } = await admin
      .from("bookings")
      .select("id, guest_name, amount, status")
      .gt("amount", 0)
      .eq("id", id)
      .single();
    if (error || !data) throw error ?? new Error("Booking not found");

    return {
      success: true,
      data: {
        id: data.id,
        name: maskName(data.guest_name) || "Guest",
        email: "",
        amount: Number(data.amount) || 0,
        description: "Homestay Booking Reservation",
        status: data.status,
        type,
      },
    };
  } catch (error) {
    logger.error("Failed to load payment target", error, { type });
    return { success: false };
  }
}
