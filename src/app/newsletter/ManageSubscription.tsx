"use client";

import { useState, useTransition } from "react";
import { manageSubscriptionAction } from "@/server/actions/newsletter.actions";
import { Button } from "@/shared/components/ui/Button";

export function ManageSubscription({
  token,
  intent,
}: {
  token: string;
  intent: "confirm" | "unsubscribe";
}) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  const run = () => {
    startTransition(async () => {
      const result = await manageSubscriptionAction({ token, intent });
      if (!result.success) {
        setMessage(result.error ?? "Something went wrong.");
        return;
      }
      setMessage(
        result.data === "confirmed"
          ? "Your subscription is confirmed. Thank you."
          : "You have been unsubscribed.",
      );
    });
  };

  if (message) return <p role="status">{message}</p>;

  return (
    <Button className="w-full" onClick={run} disabled={isPending}>
      {intent === "confirm" ? "Confirm my subscription" : "Unsubscribe"}
    </Button>
  );
}
