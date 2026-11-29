# Design refactor plan: "Many Hands" across the website

**Status:** approved by the owner with the recommended answers to section 10. Phases 1–3 pushed to main; Phase 4 built locally for owner review.

The goal is to give the whole site the style of the homepage hero and the "Our mission" section:
warm, hand-made, hopeful and unmistakably Cambodian.

## 1. Design philosophy

| Principle | What it means on a page |
| --- | --- |
| **One big idea per section** | Each section opens with one large statement, not a heading plus a box of text. |
| **Made by hand** | A saffron marker, a drawn circle or a scribble highlights the words that matter. At most one mark per section. |
| **Rooted in Cambodia** | The krama check appears as small squares, tape and bands. Khmer words where they add meaning. |
| **Paper on a warm table** | Cream background; solid colour cards and taped photos instead of thin outlined boxes. |
| **A journey, not a list** | Dashed paths connect related items such as programs, steps and years. |
| **Real people first** | Photos shown as captioned prints, large and uncropped where possible. |
| **Motion that rewards, never blocks** | Marks draw and cards settle on scroll. Content is always visible without it. |

## 2. Style rules

### Colour

| Role | Token | Use |
| --- | --- | --- |
| Canvas | `cream` | Page background |
| Paper | `surface` (white) | Forms, tables, long reading |
| Forest | `primary` | Headlines, main buttons, one feature block per page, footer |
| Butter | `secondary-container` | Second card colour |
| Sky | `tertiary-container` | Third card colour |
| Saffron | `secondary` | Marks only (use `secondary-text` for small text) |
| Coral | `coral` | Small stickers and the krama band, never body text |

### Type

- **Plus Jakarta Sans** for everything.
- **Playfair Display italic** for a few accent words inside a big headline, and for photo captions.
  Never for paragraphs, buttons, forms or Khmer.
- Three headline sizes (hero, section, card) replace the many one-off sizes used today.
- Body text at normal weight. `font-light` appears 255 times, but that weight is not even loaded.

### Shape and depth

- Cards: `rounded-md`, soft deep shadow, tilted 1 to 2 degrees on wide screens, straightening on
  hover. No tilt on forms, tables or anything people type into.
- Tape: krama strip on cards and photos, only where the item is a "paper object".
- No glass panels or blurred floating cards.

## 3. Shared building blocks (built first)

New folder `src/shared/components/editorial/`. Pages are then assembled from these, so the style
stays consistent and each page change stays small.

| Component | Purpose | Replaces |
| --- | --- | --- |
| `Kicker` | Krama square plus small capitals | 23 files with the old line-and-label |
| `Statement` + `Mark` | Large headline with marker, circle or scribble | One-off headings |
| `PageHero` | Three layouts: photo stickers, single print, words only | 7 separate hero components |
| `PaperCard` | Forest, butter, sky or white; optional tape and number | Outlined boxes (83 uses) |
| `PhotoPrint` | Captioned, taped photograph | Plain rounded images |
| `JourneyPath` | Dashed connector | New |
| `KramaBand` | Section divider | Hairline borders |
| `Section` | Spacing and background tone | Mixed container classes |

Also updated: `Button`, form fields, `Footer` (forest block with krama band), `Navbar`, and the
empty, loading and error states. `docs/UiDesignGuidelines.md` currently asks for the opposite
(glass panels and glows) and will be rewritten.

## 4. Intensity by page type

The same family everywhere, turned up or down depending on what the visitor is doing.

| Level | Where | What is used |
| --- | --- | --- |
| **Expressive** | Pages that tell the story | Statements, marks, tilted cards, prints, paths |
| **Warm** | Pages for browsing | Page hero, colour cards, prints; fewer tilts, one mark |
| **Calm** | Money, forms, accounts, legal | Cream, kicker, one headline; flat straight cards, no decoration near inputs |
| **Tool** | Member portal and staff admin | Colours and type only |

## 5. Page by page

| Phase | Page | Level | Main change | Size |
| --- | --- | --- | --- | --- |
| 1 | Shared blocks, navbar, footer | — | Foundation, navbar overlap fix | L |
| 1 | `/about` (sample page) | Expressive | Statement hero, "Our story" as a path of eras, purpose cards, Theory of Change restyle | M |
| 2 | `/` remaining sections | Expressive | Programs, impact figures, community cards, closing call | M |
| 2 | `/programs` and 3 program pages | Expressive | One program colour each; prints beside the story | L |
| 2 | `/impact`, `/get-involved` | Expressive | Figures as stickers, map in a paper frame, ways to help as cards | L |
| 3 | Team, alumni, governance and profiles | Warm | Member cards as prints; profile story keeps its layout | M |
| 3 | `/partner`, `/donors`, `/donors/[id]` | Warm | Logo and supporter walls | M |
| 3 | `/event`, `/news`, `/services`, `/report` | Warm | Event tickets, update cards, room cards | M |
| 4 | `/donate`, `/donate/*`, `/payment/*` | Calm | Clear steps and trust details; payment logic untouched | M |
| 4 | `/apply`, `/contact`, `/get-involved/volunteer` | Calm | Shared form style | S |
| 4 | `/auth/*`, `/newsletter` | Calm | Shared card | S |
| 4 | `/about/financials`, `/privacy`, `/terms`, 404, errors | Calm | Reading layout | S |
| 5 | `/portal/*` (4 pages) | Tool | Colour and type alignment | S |
| — | `/admin/*` (16 pages) | Not included | Keeps `docs/ADMIN_UI.md` | — |

Size is relative: S a few files, M one area, L several areas or new components.

## 6. How each phase is delivered

1. Build the phase on the working branch.
2. Check every changed page at phone (375 px), tablet and desktop widths, with keyboard and
   reduced motion.
3. Run typecheck, lint, unit tests, build and Playwright; add tests for new shared components.
4. Measure Lighthouse on changed routes against the budgets.
5. Show you screenshots. **Push to production only after you approve that phase.**

Phase 1 ends with a review point: you see `/about` in the new style before it spreads further.

## 7. Rules that must not be broken

- **Speed:** stay within [PERFORMANCE-STANDARDS.md](PERFORMANCE-STANDARDS.md). No new animation
  library; marks and krama are CSS and inline SVG; first paint is never hidden; one preloaded
  image per page.
- **Accessibility:** stays 100. Marks and tape are hidden from screen readers; headings remain
  real text; text on every card colour meets contrast.
- **Facts:** wording comes from the YAD brochures or from you. No invented slogans, captions,
  figures or quotes.
- **Behaviour:** routes, forms, payments, permissions, data and search metadata do not change.
- **Khmer:** no italic or tight letter spacing on Khmer text.
- **Content from the admin:** every layout works with long names, missing photos and empty lists.

## 8. Risks

| Risk | Handling |
| --- | --- |
| Decoration everywhere stops feeling special | Intensity levels; one mark per section |
| Playful styling lowers trust on donation and money pages | Those pages stay calm |
| Tilted cards overlap or clip on small screens | No tilt below tablet width; overflow tests |
| Uploaded photos vary in quality and shape | Fixed print ratios and a fallback |
| Large change breaks something | Small phases, each releasable and reversible on its own |

## 9. Problems seen during this review

To be fixed along the way:

- At 1024 px wide, "Home" in the navbar overlaps the "YAD" logo text.
- At 1024 px, the large headlines on `/about` and `/impact` run underneath the photo.
- `/about/team/resident` introduces residents with text about professionals and the Board of
  Directors. **Needs the correct wording from you.** Its browser title also repeats
  "YAD Cambodia".
- 43 uses of the old serif classes have no effect (the text renders in Plus Jakarta Sans).

## 10. Decisions needed from you

| # | Question | Recommendation |
| --- | --- | --- |
| 1 | How far should the style go? | Public site in full, portal colours only, admin unchanged |
| 2 | Release phase by phase, or all at once? | Phase by phase |
| 3 | May I propose short photo captions for your approval? | Yes; nothing published without your approval |
| 4 | Keep calm styling on donation and payment pages? | Yes |

## 11. Progress

### Phase 1 (released)

- Shared blocks in `src/shared/components/editorial/`: `Kicker`, `Mark`, `PageHero`, `PaperCard`,
  `PaperChip`, `PhotoPrint`, `JourneyPath`, `KramaBand`. Mark styles generalized in `globals.css`.
- Homepage mission section rebuilt on the shared blocks (looks the same).
- Navbar: full menu from 1280 px; menu button below (fixes the overlap at 1024 px).
- Footer: forest block with krama band, contact as a taped note; newsletter as a taped butter note.
- `/about`: new hero with photo print, Our Story as taped era cards along a drawn spine, Core
  Purpose as the page's forest block with pinned notes (no scroll pinning, GSAP uninstalled), new
  ACTIONS core values section from the brochure, Theory of Change header.
- `docs/UiDesignGuidelines.md` rewritten for this system.
- Proposed caption needing approval: "Learning together" (About hero photo).


### Phase 2 (pushed to main after owner approval)

- Finished the inherited homepage work with taped photo prints, alternating program paper cards,
  brochure-attributed reach stickers, member photo cards and forest call to action. Added Statement
  and kept photo captions in normal flow.
- Programs uses PageHero, brochure-backed sections and forest/sky/butter notes. Fixed the missing
  #programs-framework target and preserved #digital-literacy.
- Restyled the three program detail pages with their existing h1 text, paper cards and photo prints.
  Community education links to /community-centers.
- Impact uses the shared hero, paper metric cards, linked opportunity cards with a dashed journey
  and a calm reports card. Owner-authorized sample labels are preserved.
- Province map changes are limited to heading and frame. No tape or tilt near its select input.
  Map behavior, sample data and legend are preserved.
- Shared update cards also render on News with appropriate heading levels.
- Get Involved uses the shared hero and linked colored cards. Fixed volunteer and partner links.
  Removed the unused cursor glow hook. Quick form uses plain labels and straight white paper.
  Field names, action, validation and honeypot are preserved.
- Constrained JourneyPath SVG width to fix Impact overflow at 1024px. Homepage member headings
  follow h2/h3/h4.

Content withdrawn because the brochure does not establish it:
- Three IT labs, advanced-programming curriculum and tech-firm internship pipelines.
- Unavailable-curriculum download message and decorative Tech Skills 80% claim.
- Attributed Lead Field Educator quote, Mobile Tutoring Unit Beta and mobile tutoring claims.
- Rudi Boa Center, Wat Than Heimberg Center, Youth Leaders Centre and 80% school-integration goal.
- Quick form's 48-hour response/deployment promise.

Confirmation items remain open:
- About hero caption “Learning together.”
- Correct resident-page introduction and duplicated page-title wording.
- Existing program captions retain their wording. Photo/context approval remains in the content register.
- Live member records and authenticated staff journeys require operator review. Visual checks used
  synthetic public-member fixtures, including a missing photo, and empty/error data.

Validation:
- Type generation, TypeScript and 132 unit tests passed. Lint has zero errors.
- Production public browser suite passed 39 cases; 17 authenticated cases were skipped. A targeted
  regression for framework/pathway anchors and tablet overflow also passed.
- Checked homepage, program overview, three program details, Impact, Get Involved, governance,
  residents, alumni and News at 375, 1024 and 1440px. All matched viewport width with no content
  left hidden after scrolling. Reduced motion was checked separately.
- Local production Lighthouse measurements are recorded below.
- Owner approved release; commit `44539c3` was pushed to `origin/main` and the remote SHA confirmed.
  CI, deployment and the production site were not monitored.

#### Phase 2 local production Lighthouse

Lighthouse 13.6.0, three runs per route and device profile, local provider fixtures.

| Route | Profile | Median performance | Accessibility | SEO | Median CLS |
| --- | --- | --- | --- | --- | --- |
| / | mobile | 100 | 100 | 100 | 0.00013 |
| / | desktop | 100 | 100 | 100 | 0.00074 |
| /programs | mobile | 92 | 100 | 100 | 0.00013 |
| /programs | desktop | 100 | 100 | 100 | 0.00075 |
| /impact | mobile | 92 | 100 | 100 | 0.00013 |
| /impact | desktop | 100 | 100 | 100 | 0.00075 |
| /get-involved | mobile | 92 | 100 | 100 | 0.00013 |
| /get-involved | desktop | 100 | 100 | 100 | 0.00075 |


### Phase 3 (pushed to main after owner approval)

- Governance, residents and alumni use warm page heroes and existing photo member cards. Profile
  summaries remain beside equally tall photo prints on desktop. Story flow, language switching,
  photo dialogs and public record access are unchanged. Long names wrap; missing member photos
  show initials. Member card heading levels now support the listing hierarchy. Kept icon names
  from wrapping before the icon font loads, eliminating a measured profile layout shift.
- Partner filters remain straight controls above a paper logo wall. Donors use a supporter wall,
  optimized photos and shared hero/detail cards; public-view selection and existing navigation stay
  intact. Missing photos retain visible fallbacks. Legacy donor portraits outside the optimizer
  allowlist still load directly; local assets and Supabase uploads are optimized.
- Event cards use ticket-like date/location sections and dashed action separators. News retains
  its explicitly labelled sample updates. Reports use paper download cards, an h1, visible
  unavailable-PDF text and distinct empty/error messages.
- Services uses a shared photo hero and butter/sky/forest room cards. Prices and the booking form
  remain straight white surfaces. Anchor targets, field names, validation and submission actions
  are unchanged. Corrected the existing hero image alt text to describe the visible group on a
  stage; it was incorrectly described as a wooden house. No new photo caption was added.
- No payment, staff, database, permission or public-data contracts were changed. No dependencies
  were added. Local fixtures used for review are outside the repository and are not shipped.

Content confirmations still open:
- The About caption, resident introduction/title, and member/photo publication approvals listed
  above remain unresolved.
- Existing quarterly board-meeting/global-standard claims, annual independent-audit statements,
  and donor encrypted-transaction/privacy-control claims need owner evidence; styling does not
  validate these statements. They remain unchanged.
- Service prices and inclusions remain subject to the content register's operator confirmation.
- Real records, staff access, real email delivery and published PDF availability were not tested.
- Existing donor fetch failures still use the empty-list presentation; improving that distinction
  is a separate data-error-handling task.

Validation and limits:
- Node 22 type generation, TypeScript, production build and 132 unit tests passed. Full lint has
  zero errors and seven existing warnings.
- Production Playwright: 49 passed, 17 authenticated cases skipped. Added nine route checks for
  one visible h1 and phone/tablet overflow.
- Fifteen populated/missing-photo route variants checked at 375, 1024 and 1440px with local public
  fixtures: governance, residents, alumni, their profiles, partners, donor list/details, events,
  news, services and reports. No horizontal overflow, broken images or reveal content left hidden.
  Reduced-motion checks passed on every variant.
- Partner filter selection, English/Khmer switching, photo-dialog Escape/focus restoration, report
  download targets/unavailable PDFs and homestay anchor/field names passed local checks.
- JavaScript-disabled browsing exposes a pre-existing root loading/streaming limitation: content
  exists in the HTML inside Next's hidden stream container. This was reproduced on the production
  build; it is not an entrance-animation state. The shared root loading boundary is unchanged and
  requires separate follow-up. No claim of complete no-JavaScript support is made.
- Production Lighthouse measurements are recorded below. A targeted browser check also verified
  direct loading for a legacy donor photo outside the optimizer allowlist and optimization of a
  local portrait. The intercepted legacy-photo fixture never contacted an external host.
- Owner approved release; commit `c98e263` was pushed to `origin/main` and its remote SHA
  confirmed. Phase 2 commit `44539c3` is included in its ancestry. No remote CI or deployment
  monitoring was performed.

#### Phase 3 local production Lighthouse

Lighthouse 13.6.0; three runs per route/device, 78 reports, local public fixtures. All performance,
accessibility, CLS and mobile blocking-time budgets pass. SEO is 100 except donor detail (92):
its unchanged async metadata streams the description into `body`; browser inspection confirms the
meta description exists, while Lighthouse's head-only check fails. This is a pre-existing metadata
behavior, not a missing biography or a design regression; no global streaming configuration was changed.
Legacy externally hosted donor photos retain direct loading for compatibility; their file sizes are
controlled by their original hosts and are not guaranteed to meet the optimized-image budget.

| Route | Profile | Median performance | Accessibility | SEO | Median CLS | Median TBT (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| /about/governance | desktop | 100 | 100 | 100 | 0.00075 | 0 |
| /about/governance | mobile | 92 | 100 | 100 | 0.00013 | 6 |
| /about/governance/sophea-morn | desktop | 100 | 100 | 100 | 0.00075 | 0 |
| /about/governance/sophea-morn | mobile | 91 | 100 | 100 | 0.00014 | 17 |
| /about/team/alumni | desktop | 100 | 100 | 100 | 0.00075 | 0 |
| /about/team/alumni | mobile | 92 | 100 | 100 | 0.00013 | 6 |
| /about/team/alumni/alumni-preview-0 | desktop | 100 | 100 | 100 | 0.00075 | 0 |
| /about/team/alumni/alumni-preview-0 | mobile | 91 | 100 | 100 | 0.00014 | 7 |
| /about/team/resident | desktop | 100 | 100 | 100 | 0.00075 | 0 |
| /about/team/resident | mobile | 92 | 100 | 100 | 0.00013 | 6 |
| /about/team/resident/resident-preview-0 | desktop | 100 | 100 | 100 | 0.00075 | 0 |
| /about/team/resident/resident-preview-0 | mobile | 91 | 100 | 100 | 0.00014 | 6 |
| /donors | desktop | 100 | 100 | 100 | 0.00082 | 0 |
| /donors | mobile | 92 | 100 | 100 | 0.00013 | 11 |
| /donors/00000000-0000-4000-8000-000000000000 | desktop | 100 | 100 | 92 | 0.00262 | 0 |
| /donors/00000000-0000-4000-8000-000000000000 | mobile | 92 | 100 | 92 | 0.00014 | 10 |
| /event | desktop | 100 | 100 | 100 | 0.00075 | 0 |
| /event | mobile | 92 | 100 | 100 | 0.00013 | 6 |
| /news | desktop | 100 | 100 | 100 | 0.00075 | 0 |
| /news | mobile | 91 | 100 | 100 | 0.00013 | 9 |
| /partner | desktop | 100 | 100 | 100 | 0.00075 | 0 |
| /partner | mobile | 92 | 100 | 100 | 0.00013 | 7 |
| /report | desktop | 100 | 100 | 100 | 0.00076 | 0 |
| /report | mobile | 100 | 100 | 100 | 0.00013 | 6 |
| /services | desktop | 100 | 100 | 100 | 0.00144 | 0 |
| /services | mobile | 92 | 100 | 100 | 0.00013 | 8 |

Review screenshots are saved outside the repository in the shared session notes, under
`phase3-review`: services-tablet.png, events-phone.png, profile-tablet-fixture.png and
donors-tablet-fixture.png. Member/donor/event data in these previews is synthetic local test data.


### Phase 4 (pushed to main with phase 5)

- Added `CalmHeading` for immediately visible page headings. Forms, donation, payment, accounts
  and reading pages use cream canvases and straight white panels with restrained shadows.
- `/donate` keeps the original bank QR image, merchant identity, download link and direct route.
  Donation flow/review and donation payment URLs still redirect to `/donate`; advanced donation
  checkout stays hidden. No bank or Stripe configuration was changed.
- Apply and Contact use the existing shared input/select/textarea controls. Field names, validation,
  honeypots, dirty-form protection, server actions and success/error flows are preserved. Volunteer
  information and prices use calm panels; their existing content remains pending confirmation.
- Login and registration reuse `AuthCard` with one h1, readable text, white fields and keyboard focus.
  Reset, forgot-password and newsletter pages share this shell. Blank reserved error space no longer
  exposes placeholder error text to assistive technology. OAuth, redirects and account logic remain
  unchanged.
- Booking payment pages share `PaymentSummary`; long values wrap and icons keep their width.
  Method buttons announce selection, bank reference input has an associated label, copy controls
  have names, and pending spinners respect reduced motion. Amounts, status logic, provider calls and
  payment actions remain unchanged. The Stripe frame itself is provider-owned and was not restyled.
- Financials retains data-driven reports, loading, empty and failure states. Privacy and Terms use
  aligned reading columns. The 404 and page-error screens remove glass/glow treatments; root failure
  has a small native-styled fallback that does not depend on CSS or the icon font. Retry callbacks
  are preserved. Portal and staff screens are outside this phase.
- Further content confirmations are recorded in `docs/content-audit/IMPLEMENTATION-STATUS.md`.
  Existing prices, policy dates and operational promises have not been silently rewritten.

Validation and limits:
- Node 22 type generation, TypeScript, production build and 135 unit tests passed. Lint has zero
  errors and two existing warnings in Navbar and Supabase middleware.
- Production Playwright: 66 passed, 17 authenticated staff cases skipped. The 17 Phase 4 tests
  passed again after final fixes. Checks cover a single visible h1, responsive widths, form field
  names, invalid-input focus, reset/newsletter recovery and the existing donation redirects.
- Fourteen public routes checked at 375, 1024 and 1440px, plus five booking-payment/status variants
  with synthetic records. No page overflow or broken images. Reduced-motion and keyboard checks
  passed. Fixed the volunteer sidebar heading at tablet width and a report-download accessible-name
  mismatch discovered during this review.
- Local booking fixtures verified method selection/navigation and required-reference focus. The
  Stripe shell was inspected with provider scripts and submission requests blocked; no real
  Checkout iframe, settlement, bank transfer or payment confirmation was tested.
- Root failure markup was rendered in isolation without application CSS: it fit all three widths,
  retained a keyboard-focusable native button and did not disclose the supplied diagnostic error.
  An actual root-layout crash/retry, authenticated password reset, OAuth, email delivery, live
  records and staff workflows still require operator testing.
- The root loading/streaming limitation documented in Phase 3 also applies here; no claim of full
  no-JavaScript navigation is made. New heading markup itself is visible in server rendering.
- No dependency, schema, permission, provider configuration or payment/action contract was changed.
  All synthetic provider fixtures and bank settings stayed outside the repository.
- Phase 4 is committed locally for review. Section 6 requires owner approval before its push.
  CI, deployment and production were not monitored.

#### Phase 4 local production Lighthouse

Lighthouse 13.6.0, three runs per route and device profile, 90 final reports. Performance,
accessibility, CLS and mobile blocking-time budgets pass. All accessibility audits with a score
pass, including the report-download name check. SEO is 100 on indexable routes; account,
subscription and selected payment routes retain existing indexing restrictions (their only failed
SEO audit is `is-crawlable`). These restrictions were not loosened to improve a score.

Booking measurements use synthetic records and local configuration, including a logo standing in
for the configured QR asset. They do not measure bank/Stripe latency or validate a payment code.
The actual static donation QR asset is unchanged and is measured on `/donate`. Third-party Stripe
checkout, authenticated reset form and error boundaries are not represented by Lighthouse scores.

| Route | Profile | Median performance | Accessibility | SEO | Median CLS | Median TBT (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| /about/financials | desktop | 100 | 100 | 100 | 0.00075 | 0 |
| /about/financials | mobile | 100 | 100 | 100 | 0.00013 | 6 |
| /apply | desktop | 100 | 100 | 100 | 0.00074 | 0 |
| /apply | mobile | 100 | 100 | 100 | 0.00013 | 7 |
| /auth/forgot-password | desktop | 100 | 100 | 63 | 0.00000 | 0 |
| /auth/forgot-password | mobile | 100 | 100 | 63 | 0.00001 | 6 |
| /auth/login | desktop | 100 | 100 | 66 | 0.00001 | 0 |
| /auth/login | mobile | 100 | 100 | 66 | 0.00003 | 10 |
| /auth/register | desktop | 100 | 100 | 66 | 0.00181 | 0 |
| /auth/register | mobile | 100 | 100 | 66 | 0.00003 | 6 |
| /auth/reset-password | desktop | 100 | 100 | 63 | 0.00000 | 0 |
| /auth/reset-password | mobile | 100 | 100 | 63 | 0.00001 | 8 |
| /contact | desktop | 100 | 100 | 100 | 0.00100 | 0 |
| /contact | mobile | 100 | 100 | 100 | 0.00067 | 7 |
| /donate | desktop | 100 | 100 | 100 | 0.00075 | 0 |
| /donate | mobile | 92 | 100 | 100 | 0.00013 | 8 |
| /get-involved/volunteer | desktop | 100 | 100 | 100 | 0.00075 | 0 |
| /get-involved/volunteer | mobile | 100 | 100 | 100 | 0.00013 | 6 |
| /newsletter | desktop | 100 | 100 | 63 | 0.00000 | 0 |
| /newsletter | mobile | 100 | 100 | 63 | 0.00001 | 10 |
| /payment (booking fixture) | desktop | 100 | 100 | 100 | 0.00174 | 0 |
| /payment (booking fixture) | mobile | 100 | 100 | 100 | 0.00632 | 9 |
| /payment/local (booking fixture) | desktop | 100 | 100 | 66 | 0.00082 | 0 |
| /payment/local (booking fixture) | mobile | 94 | 100 | 66 | 0.00003 | 6 |
| /payment/success | desktop | 100 | 100 | 63 | 0.00002 | 0 |
| /payment/success | mobile | 100 | 100 | 63 | 0.00010 | 10 |
| /privacy | desktop | 100 | 100 | 100 | 0.00074 | 0 |
| /privacy | mobile | 100 | 100 | 100 | 0.00013 | 6 |
| /terms | desktop | 100 | 100 | 100 | 0.00074 | 0 |
| /terms | mobile | 100 | 100 | 100 | 0.00013 | 6 |

Review screenshots are outside the repository in the shared session notes under `phase4-review`:
contact-tablet.png, donate-phone.png, login-phone.png, register-phone.png, privacy-tablet.png,
volunteer-tablet.png, financials-tablet-fixture.png, 404-phone.png and
root-error-without-stylesheet-phone.png. Financial-report records in that preview are synthetic.


### Phase 5 and final review (pushed to main)

Review of phases 2–4 (Codex): checked the homepage, programs, Get Involved, donate, login and the
restyled pages at phone and desktop widths, the content withdrawals against
`docs/documents/CORE.md`, and reran every check. No regressions found.

Member portal (tool level: colours and type only, no tilts, tape or marks):
- Portal layout uses the public cream canvas and white surfaces, with a thin forest krama edge
  under the header. Header shows the YAD logo; "Portal" uses `secondary-text` (the old saffron
  text failed contrast).
- `PortalPageHeader`: kicker "Member portal" and a forest headline. `PortalPageLayout` drops a
  no-op entrance-animation class. `SummaryCard`: white paper card with a colour top edge and
  tone icon; small accent text uses the darker ink of each colour (4.5:1).
- Dashboard, volunteer and member bookings/donations tables: removed `font-light` and font-family
  classes that had no effect; saffron and blue small text switched to the accessible inks.
- Authenticated portal screens were checked through a temporary local preview with sample props
  (removed before commit); real signed-in journeys still need operator testing.

Clean-up of unused code (rendered nowhere; contained the old styling and the unverified "94%"
figures flagged earlier):
- Deleted 17 components: VoicesOfImpact, GlobalFootprint, DonorCalculator, StudentJourney
  (section and card), homepage infographics (WaffleChart, EnhancedStatCard), financial charts
  (AllocationDonut, GrowthBarChart, EfficiencyBars, CustomChartTooltip), unused map pieces
  (ProvinceTooltip, ProvinceStatsPanel, ImpactNode and its CSS), PartnerLogos, DonationOptions,
  DonationImpact, AnimatedCounter.
- Removed their constants (`donations.ts`, homepage METRICS/VOICES_DATA/PARTNERS, chart data,
  impact nodes and journey stages) and the `recharts` and `react-is` dependencies.

Validation: TypeScript, lint (0 errors), 135 unit tests, production build, Playwright 66 passed /
17 authenticated skipped. Lighthouse 13.6 (local): `/` 100/100 and `/impact` 92/100
(mobile/desktop), Accessibility 100, Agentic Browsing 3/3, CLS ≤ 0.001. No high-severity
production dependency advisories (moderate Sentry build-plugin advisories pre-exist on main).

## Shared button and form rules

- Buttons use sentence-case, semibold labels at 14px or larger (`Button.tsx`). Do not restyle their
  colour or casing per page. `kicker-label` is for section labels, not buttons.
- Public forms use `FormField` with `FormInput`, `FormSelect` or `FormTextarea`, on
  `FORM_CARD_CLASSES`, with a full-width `size="lg"` submit button.
- Fields are required unless marked "(optional)". Do not add asterisks.


## Subsequent owner decision: retire member access

The owner superseded the member-portal portion of this design plan: public login/account controls
and the member portal are removed. Staff access is through `/loing` only. The portal's previous
visual work is historical; do not restore its public entry points. See [STAFF_ACCESS.md](STAFF_ACCESS.md)
for routing, authorization and recovery behavior. Existing records are retained for staff.
