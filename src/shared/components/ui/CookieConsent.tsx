"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { readConsent, saveConsent } from "@/lib/consent";
import { Button } from "@/shared/components/ui/Button";

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Only show if the user hasn't made a choice yet
    if (!readConsent()) {
      // Small delay to prevent layout shift jarring on immediate load
      const timer = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    saveConsent("accepted");
    setShow(false);
  };

  const handleDecline = () => {
    saveConsent("declined");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] md:p-6 motion-safe:animate-fade-up pointer-events-none">
      <div className="max-h-[70dvh] overflow-y-auto max-w-4xl mx-auto bg-surface-container-highest border border-outline-variant/40 rounded-md shadow-2xl p-6 pointer-events-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex-1">
          <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl" aria-hidden="true">
              cookie
            </span>
            We value your privacy
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant">
            We use essential cookies to run this site. With your consent we also record how pages
            are used, with text and images hidden, to find and fix problems. See our{" "}
            <Link
              href="/privacy"
              className="text-primary hover:underline focus-visible:underline focus-visible:outline-none rounded-sm"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
          <Button variant="outline" onClick={handleDecline} className="w-full sm:w-auto">
            Decline Optional
          </Button>
          <Button variant="primary" onClick={handleAccept} className="w-full sm:w-auto">
            Accept All
          </Button>
        </div>
      </div>
    </div>
  );
}
