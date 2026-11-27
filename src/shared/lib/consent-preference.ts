export const CONSENT_PREFERENCE_KEY = "yad-cookie-consent";

export function isConsentPreference(
  value: string | null | undefined,
): value is "accepted" | "declined" {
  return value === "accepted" || value === "declined";
}

export type ConsentPreference = "accepted" | "declined";

/** Fired when the visitor chooses, so optional tracking can start or stop. */
export const CONSENT_EVENT = "yad-consent-change";

export function announceConsent(preference: ConsentPreference) {
  window.dispatchEvent(new CustomEvent<ConsentPreference>(CONSENT_EVENT, { detail: preference }));
}

/** The saved choice in the browser: the cookie first, then older local storage. */
export function readConsent(): ConsentPreference | null {
  const fromCookie = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${CONSENT_PREFERENCE_KEY}=`))
    ?.split("=")[1];
  if (isConsentPreference(fromCookie)) return fromCookie;
  try {
    const stored = localStorage.getItem(CONSENT_PREFERENCE_KEY);
    return isConsentPreference(stored) ? stored : null;
  } catch {
    return null; // storage blocked: treat as no consent
  }
}
