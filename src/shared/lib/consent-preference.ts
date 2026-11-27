export const CONSENT_PREFERENCE_KEY = "yad-cookie-consent";

export function isConsentPreference(
  value: string | null | undefined,
): value is "accepted" | "declined" {
  return value === "accepted" || value === "declined";
}
