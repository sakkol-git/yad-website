/**
 * Every Material Symbols icon the site shows. The icon font is requested with only these glyphs
 * (about 16 KB instead of about 450 KB for the whole font), so an icon missing from this list
 * renders as its name in plain text.
 *
 * Adding an icon: add its name here, keeping alphabetical order (Google Fonts requires it).
 * `src/__tests__/material-icons.test.ts` fails when a component uses an icon that is not listed.
 */
export const MATERIAL_ICONS = [
  "account_balance",
  "account_circle",
  "add",
  "apartment",
  "apps",
  "arrow_back",
  "arrow_downward",
  "arrow_forward",
  "arrow_right_alt",
  "arrow_upward",
  "assignment",
  "assignment_ind",
  "assignment_turned_in",
  "auto_stories",
  "bed",
  "book_online",
  "calculate",
  "calendar_today",
  "card_membership",
  "check",
  "check_circle",
  "chevron_left",
  "chevron_right",
  "child_care",
  "clean_hands",
  "cleaning_services",
  "close",
  "code",
  "computer",
  "construction",
  "content_copy",
  "credit_card",
  "dashboard",
  "description",
  "devices",
  "diversity_3",
  "door_front",
  "door_open",
  "download",
  "eco",
  "emoji_events",
  "error",
  "event",
  "expand_more",
  "explore_off",
  "family_restroom",
  "favorite",
  "group",
  "groups",
  "handshake",
  "help",
  "history",
  "home",
  "how_to_reg",
  "image",
  "inbox",
  "info",
  "king_bed",
  "local_dining",
  "local_library",
  "location_on",
  "lock",
  "lock_person",
  "login",
  "logout",
  "mail",
  "manage_accounts",
  "menu",
  "more_vert",
  "night_shelter",
  "open_in_new",
  "palette",
  "park",
  "payments",
  "pending",
  "person",
  "person_add",
  "phone",
  "photo_camera",
  "photo_library",
  "pie_chart",
  "public",
  "qr_code_scanner",
  "refresh",
  "restaurant",
  "schedule",
  "school",
  "search",
  "search_off",
  "security",
  "soup_kitchen",
  "spa",
  "sports_soccer",
  "stars",
  "translate",
  "trending_down",
  "trending_up",
  "unfold_more",
  "verified",
  "verified_user",
  "view_column",
  "volunteer_activism",
  "warning",
  "wifi",
  "work",
] as const;

export type MaterialIcon = (typeof MATERIAL_ICONS)[number];

const KNOWN = new Set<string>(MATERIAL_ICONS);

/** For icon names stored in the database: unknown names fall back rather than showing as text. */
export function materialIcon(name: string | null | undefined, fallback: MaterialIcon): string {
  return name && KNOWN.has(name) ? name : fallback;
}

/** The icon font stylesheet, limited to the icons above. `display=block` avoids flashing icon names as text. */
export const MATERIAL_ICONS_STYLESHEET =
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0" +
  `&icon_names=${MATERIAL_ICONS.join(",")}&display=block`;

/**
 * Inline script for the document head: adds the icon stylesheet without making it render-blocking
 * (stylesheets added by script never block the first paint) and marks the page while the icon
 * font loads, so CSS can keep the icons invisible until then.
 */
export function loadIconFont(href: string) {
  return `(function(){var d=document,h=d.documentElement,l=d.createElement("link");h.dataset.icons="loading";var done=function(){delete h.dataset.icons};l.rel="stylesheet";l.href=${JSON.stringify(href)};l.onload=function(){d.fonts.load('24px "Material Symbols Outlined"').then(done,done)};l.onerror=done;setTimeout(done,3000);d.head.appendChild(l)})()`;
}
