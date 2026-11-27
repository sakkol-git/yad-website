/** Cache tags for public data; admin writes expire them. */
export const CACHE_TAGS = {
  members: "members",
  partners: "partners",
  donors: "donors",
  events: "events",
  reports: "reports",
  impact: "impact",
} as const;
