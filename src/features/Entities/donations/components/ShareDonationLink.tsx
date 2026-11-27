"use client";

import { useState } from "react";
import { Button } from "@/shared/components/ui/Button";

export function ShareDonationLink() {
  const [feedback, setFeedback] = useState("");
  const [fallback, setFallback] = useState("");
  async function copyLink() {
    const publicUrl = new URL("/donate", window.location.origin).href;
    try {
      await navigator.clipboard.writeText(publicUrl);
      setFeedback("Donation page link copied.");
      setFallback("");
    } catch {
      setFallback(publicUrl);
      setFeedback("Select and copy the donation page link.");
    }
  }
  return (
    <div className="mt-8 space-y-2">
      <Button variant="outline" onClick={copyLink}>Copy donation page link</Button>
      <p role="status">{feedback}</p>
      {fallback && <input aria-label="Public donation page link" readOnly value={fallback}
        onFocus={(event) => event.currentTarget.select()} />}
    </div>
  );
}
