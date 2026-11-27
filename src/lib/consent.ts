/** The visitor's cookie choice. Optional tracking runs only after "accepted". */
export const CONSENT_KEY = "yad-cookie-consent";
export const CONSENT_EVENT = "yad-consent-change";

export type Consent = "accepted" | "declined";

export function readConsent(): Consent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "accepted" || value === "declined" ? value : null;
  } catch {
    return null; // storage blocked: treat as no consent
  }
}

export function saveConsent(value: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // The choice still applies to this page view.
  }
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, { detail: value }));
}
