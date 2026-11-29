export const CATEGORIES = [
  "All Partners",
  "International NGOs",
  "Local Organizations",
  "Corporate Sponsors",
];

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
