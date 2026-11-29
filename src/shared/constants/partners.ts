/** The choices staff get for a partner's type in the admin form. */
export const PARTNERSHIP_TYPES = [
  "NGO",
  "University",
  "School",
  "Corporate Sponsor",
  "Foundation",
  "Government Institution",
  "Community Organisation",
  "Individual Sponsor",
  "Other",
];

/** A listed type, no type, or the value the record already has (typed before the list existed). */
export function isAllowedPartnershipType(value: string | null, current?: string | null) {
  return !value || value === current?.trim() || PARTNERSHIP_TYPES.includes(value);
}

/** A partner's saved type, spelled as in the list when only the letter case differs. */
export function partnerType(saved: string | null) {
  const value = saved?.trim();
  if (!value) return null;
  return PARTNERSHIP_TYPES.find((type) => type.toLowerCase() === value.toLowerCase()) ?? value;
}

/**
 * The public Partners page filters: one for each type that at least one partner has. Listed types
 * come in list order, then types typed before the list existed, with "Other" last.
 */
export function partnerFilters(types: (string | null)[]) {
  const present = new Map<string, string>();
  for (const type of types) {
    if (type && !present.has(type.toLowerCase())) present.set(type.toLowerCase(), type);
  }
  const rank = (type: string) => {
    if (type === "Other") return PARTNERSHIP_TYPES.length + 1;
    const index = PARTNERSHIP_TYPES.indexOf(type);
    return index === -1 ? PARTNERSHIP_TYPES.length : index;
  };
  return [...present.values()].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
}

/**
 * The address a partner's card opens. "example.org" gains https://. Anything that isn't a web page,
 * such as an email or script address, gives null.
 */
export function partnerWebsite(value: string | null | undefined) {
  const text = value?.trim();
  if (!text) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
    return url.hostname.includes(".") && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}
