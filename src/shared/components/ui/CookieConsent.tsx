"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  CONSENT_PREFERENCE_KEY,
  isConsentPreference,
  announceConsent,
} from "@/shared/lib/consent-preference";
import { Button } from "@/shared/components/ui/Button";

function savePreferenceCookie(preference: "accepted" | "declined") {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_PREFERENCE_KEY}=${preference}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
}

export function CookieConsent({ hasConsentPreference }: { hasConsentPreference: boolean }) {
  const [show, setShow] = useState(!hasConsentPreference);

  useEffect(() => {
    if (hasConsentPreference) return;

    // Carry forward preferences saved by versions that only used local storage.
    try {
      const preference = localStorage.getItem(CONSENT_PREFERENCE_KEY);
      if (isConsentPreference(preference)) {
        savePreferenceCookie(preference);
        setShow(false);
      }
    } catch {
      // The banner can still be dismissed when browser storage is unavailable.
    }
  }, [hasConsentPreference]);

  function choosePreference(preference: "accepted" | "declined") {
    savePreferenceCookie(preference);
    try {
      localStorage.setItem(CONSENT_PREFERENCE_KEY, preference);
    } catch {
      // The cookie is sufficient for the next page request.
    }
    announceConsent(preference);
    setShow(false);
  }

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] md:p-6 pointer-events-none">
      <div
        data-public-panel
        className="max-h-[70dvh] overflow-y-auto max-w-4xl mx-auto bg-surface-container-highest border border-outline-variant/40 rounded-md shadow-2xl p-6 pointer-events-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div className="flex-1">
          <h2 className="mb-2 text-base font-semibold text-on-surface">Cookie preferences</h2>
          <p className="text-sm text-on-surface-variant">
            Choose whether to allow optional cookies, which let us record how pages are used with
            text and images hidden. See our{" "}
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
          <Button
            variant="outline"
            onClick={() => choosePreference("declined")}
            className="w-full sm:w-auto"
          >
            Decline Optional
          </Button>
          <Button
            variant="primary"
            onClick={() => choosePreference("accepted")}
            className="w-full sm:w-auto"
          >
            Accept All
          </Button>
        </div>
      </div>
    </div>
  );
}
