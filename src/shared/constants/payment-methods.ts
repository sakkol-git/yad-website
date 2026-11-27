/** The database holds historical and current spellings; each group is one method. */
export const PAYMENT_METHOD_GROUPS = {
  card: { label: "Card (Stripe)", values: ["Stripe", "card"], icon: "credit_card" },
  khqr: { label: "KHQR", values: ["KHQR", "khqr"], icon: "qr_code_scanner" },
  bank: { label: "Bank transfer", values: ["bank_transfer"], icon: "account_balance" },
  cash: { label: "Cash", values: ["Cash", "cash"], icon: "payments" },
  other: { label: "Other", values: ["Other"], icon: "payments" },
} as const;

export type PaymentMethodGroup = keyof typeof PAYMENT_METHOD_GROUPS;

export const PAYMENT_METHOD_KEYS = Object.keys(PAYMENT_METHOD_GROUPS) as PaymentMethodGroup[];

export function methodGroup(method: string | null | undefined): PaymentMethodGroup {
  return (
    PAYMENT_METHOD_KEYS.find((key) =>
      (PAYMENT_METHOD_GROUPS[key].values as readonly string[]).includes(method ?? ""),
    ) ?? "other"
  );
}
