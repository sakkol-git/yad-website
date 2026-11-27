import { unstable_cache } from "next/cache";
import { createStaticClient } from "@/shared/lib/supabase/server";
import { MembersRepository } from "./repositories/members";
import { PartnersRepository } from "./repositories/partners";
import { EventsRepository } from "./repositories/events";
import { ReportsRepository } from "./repositories/reports";
import { donorsService } from "./services/donors.service";
import { CACHE_TAGS } from "./cache-tags";

/**
 * Cached reads for the public site. Pages render per request (the CSP nonce needs
 * that), so caching the data is what keeps database load low. Admin writes expire
 * the matching tag; the time limit covers edits made outside the app. A failed
 * read throws and is therefore not cached.
 */
function cached<A extends unknown[], R>(
  tag: string,
  key: string,
  load: (...args: A) => Promise<R>,
) {
  return unstable_cache(load, ["public", key], { tags: [tag], revalidate: 3600 });
}

const members = new MembersRepository();
const partners = new PartnersRepository();
const events = new EventsRepository();
const reports = new ReportsRepository();

export const getMembersByCategory = cached(
  CACHE_TAGS.members,
  "members-by-category",
  (category: string) => members.getPublicMembersByCategory(createStaticClient(), category),
);

export const getMemberBySlug = cached(CACHE_TAGS.members, "member-by-slug", (slug: string) =>
  members.getPublicMemberBySlug(createStaticClient(), slug),
);

export const getPartners = cached(CACHE_TAGS.partners, "partners", () =>
  partners.getAllPublic(createStaticClient()),
);

export const getEvents = cached(CACHE_TAGS.events, "events", () =>
  events.getAllPublic(createStaticClient()),
);

export const getReports = cached(CACHE_TAGS.reports, "reports", () =>
  reports.getAllPublic(createStaticClient()),
);

export const getDonors = cached(CACHE_TAGS.donors, "donors", () =>
  donorsService.getPublicDonors(createStaticClient()),
);
