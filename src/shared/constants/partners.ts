export const CATEGORIES = ["All Partners", "NGOs", "Local Organizations", "Corporate Sponsors"];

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

/**
 * The filter a partner appears under on the public Partners page. A type from the list decides it;
 * records without one keep their stored category.
 */
export function partnerCategory(type: string | null, category: string | null) {
  if (type === "NGO") return "NGOs";
  if (type === "Corporate Sponsor") return "Corporate Sponsors";
  if (type && PARTNERSHIP_TYPES.includes(type)) return "Local Organizations";
  // "International NGOs" is the stored name from before the filter covered every NGO.
  if (category === "International NGOs") return "NGOs";
  return category || "Local Organizations";
}
