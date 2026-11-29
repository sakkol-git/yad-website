import type { Metadata } from "next";
import { AuthCard } from "@/features/Entities/auth/components/AuthCard";
import { ManageSubscription } from "./ManageSubscription";

export const metadata: Metadata = { title: "Newsletter", robots: "noindex" };

export default async function NewsletterPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; action?: string }>;
}) {
  const { token, action } = await searchParams;
  const intent = action === "unsubscribe" ? "unsubscribe" : "confirm";

  return (
    <AuthCard
      kicker="Newsletter"
      title={intent === "confirm" ? "Confirm subscription" : "Unsubscribe"}
    >
      {token ? (
        <ManageSubscription token={token} intent={intent} />
      ) : (
        <p>Please use the link from your email.</p>
      )}
    </AuthCard>
  );
}
