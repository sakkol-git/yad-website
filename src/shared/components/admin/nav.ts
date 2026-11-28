/** Work waiting on staff, counted for the sidebar badges and the dashboard queue. */
export interface AttentionCounts {
  applications: number;
  volunteers: number;
  inquiries: number;
  bookingRequests: number;
  bookingsInReview: number;
  bookingPayments: number;
  transfers: number;
}

export interface NavItem {
  /** Sidebar label; also the page title and the top bar name. */
  name: string;
  href: string;
  icon: string;
  adminOnly?: boolean;
  /** Which waiting work this page clears, for its badge. */
  queue?: (counts: AttentionCounts) => number;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

// Hiding links is for clarity only; every page and action checks the role itself.
export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Overview",
    items: [{ name: "Dashboard", href: "/admin/dashboard", icon: "dashboard" }],
  },
  {
    label: "Programs",
    items: [
      { name: "Events", href: "/admin/events", icon: "event" },
      { name: "Programs", href: "/admin/programs", icon: "school" },
      {
        name: "Applications",
        href: "/admin/applications",
        icon: "assignment",
        adminOnly: true,
        queue: (c) => c.applications,
      },
      { name: "Reports", href: "/admin/reports", icon: "description", adminOnly: true },
    ],
  },
  {
    label: "People",
    items: [
      { name: "Donors", href: "/admin/donors", icon: "groups", adminOnly: true },
      { name: "Members", href: "/admin/members", icon: "card_membership" },
      { name: "Partners", href: "/admin/partners", icon: "handshake" },
      {
        name: "Volunteers",
        href: "/admin/volunteers",
        icon: "assignment_ind",
        adminOnly: true,
        queue: (c) => c.volunteers,
      },
      {
        name: "Inquiries",
        href: "/admin/inquiries",
        icon: "inbox",
        adminOnly: true,
        queue: (c) => c.inquiries,
      },
      { name: "Users", href: "/admin/users", icon: "manage_accounts", adminOnly: true },
    ],
  },
  {
    label: "Operations",
    items: [
      {
        name: "Donations",
        href: "/admin/donations",
        icon: "volunteer_activism",
        queue: (c) => c.transfers,
      },
      {
        name: "Bookings",
        href: "/admin/bookings",
        icon: "book_online",
        queue: (c) => c.bookingRequests + c.bookingsInReview + c.bookingPayments,
      },
      { name: "Homestays", href: "/admin/homestays", icon: "home", adminOnly: true },
      { name: "Audit log", href: "/admin/audit", icon: "history", adminOnly: true },
      { name: "Image storage", href: "/admin/media", icon: "photo_library", adminOnly: true },
    ],
  },
];

export function navGroupsFor(role: string): NavGroup[] {
  return NAV_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter((item) => role === "admin" || !item.adminOnly),
  })).filter((group) => group.items.length > 0);
}

/** The nav item for a path, matching nested paths too. */
export function navItemFor(pathname: string | null): NavItem | undefined {
  if (!pathname) return undefined;
  return NAV_GROUPS.flatMap((group) => group.items).find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  );
}

/** Page title for a staff route, taken from the sidebar so the two always match. */
export function pageTitle(href: string): string {
  return navItemFor(href)?.name ?? "Staff portal";
}
