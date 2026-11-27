# YAD Cambodia UI/UX master improvement plan

## Executive summary

Start with the truthfulness of the transaction screens and the usability of the public site on a phone. A visitor can reach a receipt headline without a payment reference. At 390px three public pages extended past the viewport. Both issues deserve attention before investing in additional motion. Keep the existing green, editorial serif and community photography. Use the same underlying control language for donors and staff, with different density and content priorities.

## Application inventory and evidence

Baseline revision `bad49ee`. Payment and authentication files changed concurrently during planning. Recheck those steps against the integrated working tree before implementation. The following inventory pairs every App Router page with an anonymous Chrome navigation against the available local production build. The observation is the resulting heading, redirect or response, sampled shortly after DOMContentLoaded at 390px. Dynamic details used a synthetic missing identifier. This verifies the missing-record experience only. Protected screens were inspected in source. Payment submission, live settlement, signed-in role journeys, actual assistive technology and reader comprehension require separate acceptance evidence. Headings below preserve extracted word boundaries. An HTTP 200 may still render a missing-record page.

| Page source relative to src/app | Browser result | Width beyond viewport |
|---|---|---:|
| `(admin)/admin/applications/page.tsx` | → /auth/login | 0 |
| `(admin)/admin/bookings/page.tsx` | → /auth/login | 0 |
| `(admin)/admin/dashboard/page.tsx` | → /auth/login | 0 |
| `(admin)/admin/donations/page.tsx` | → /auth/login | 0 |
| `(admin)/admin/donors/page.tsx` | → /auth/login | 0 |
| `(admin)/admin/events/page.tsx` | → /auth/login | 0 |
| `(admin)/admin/homestays/page.tsx` | → /auth/login | 0 |
| `(admin)/admin/inquiries/page.tsx` | → /auth/login | 0 |
| `(admin)/admin/members/page.tsx` | → /auth/login | 0 |
| `(admin)/admin/partners/page.tsx` | → /auth/login | 0 |
| `(admin)/admin/programs/page.tsx` | → /auth/login | 0 |
| `(admin)/admin/reports/page.tsx` | → /auth/login | 0 |
| `(admin)/admin/users/page.tsx` | → /auth/login | 0 |
| `(admin)/admin/volunteers/page.tsx` | → /auth/login | 0 |
| `(main)/about/financials/page.tsx` | FinancialTransparency. | 98 |
| `(main)/about/governance/[slug]/page.tsx` | 404 | 0 |
| `(main)/about/governance/page.tsx` | Governance&Teams. | 0 |
| `(main)/about/page.tsx` | YouthAdvancementfordevelopment | 350 |
| `(main)/about/team/alumni/[slug]/page.tsx` | 404 | 0 |
| `(main)/about/team/alumni/page.tsx` | AlumniMentors. | 0 |
| `(main)/about/team/resident/[slug]/page.tsx` | 404 | 0 |
| `(main)/about/team/resident/page.tsx` | TheResidents. | 0 |
| `(main)/apply/page.tsx` | Student Applications | 0 |
| `(main)/contact/page.tsx` | GetinTouch. | 0 |
| `(main)/donors/[id]/page.tsx` | 404 | 0 |
| `(main)/donors/page.tsx` | Empoweringchange,together. | 0 |
| `(main)/event/page.tsx` | OurEvents. | 0 |
| `(main)/get-involved/page.tsx` | MobilizeYourCapital. | 0 |
| `(main)/get-involved/volunteer/page.tsx` | VolunteerWithUs | 0 |
| `(main)/impact/page.tsx` | MeasuringwhatMatters. | 706 |
| `(main)/news/page.tsx` | News&Stories | 0 |
| `(main)/page.tsx` | Empowering Cambodia's Future Leaders | 0 |
| `(main)/partner/page.tsx` | Drivingchangethroughpartnerships. | 0 |
| `(main)/privacy/page.tsx` | PrivacyPolicy. | 0 |
| `(main)/programs/community-schools/page.tsx` | CommunitySchools&SlumEducation | 0 |
| `(main)/programs/dltc/page.tsx` | DormitoryandLeadershipTrainingCentre(DLTC) | 0 |
| `(main)/programs/page.tsx` | SystemsofChange. | 0 |
| `(main)/programs/porridge-for-hope/page.tsx` | PorridgeforHope | 0 |
| `(main)/report/page.tsx` | No h1 sampled | 0 |
| `(main)/services/homestay/page.tsx` | HomestayProgram | 0 |
| `(main)/services/page.tsx` | ExperienceauthenticCambodia. | 0 |
| `(main)/terms/page.tsx` | TermsofService. | 0 |
| `(portal)/portal/bookings/page.tsx` | → /auth/login | 0 |
| `(portal)/portal/dashboard/page.tsx` | → /auth/login | 0 |
| `(portal)/portal/donations/page.tsx` | → /auth/login | 0 |
| `(portal)/portal/volunteer/page.tsx` | → /auth/login | 0 |
| `auth/login/page.tsx` | Welcome to YAD Cambodia | 0 |
| `auth/register/page.tsx` | Join YAD Cambodia | 0 |
| `donate/flow/page.tsx` | No h1 sampled | 0 |
| `donate/page.tsx` | TheirPotential.YourCatalyst. | 0 |
| `donate/review/page.tsx` | Review Your Donation | 0 |
| `payment/local/page.tsx` | → / | 0 |
| `payment/page.tsx` | → / | 0 |
| `payment/stripe/page.tsx` | → / | 0 |
| `payment/success/page.tsx` | Donation Received | 0 |

### Architecture and current maturity

App Router composes role-based layouts, feature components in `src/features/Entities` and `src/features/Static`, and primitives under `src/shared/components`. Tailwind v4 maps CSS theme variables to utilities. GSAP reveal primitives share animation configuration and a reduced-motion hook. Client components handle local form and table state while server actions and Supabase govern persistence. Keep UI permissions downstream of server authorization. Recharts, map geometry, Stripe checkout and the smooth-scroll provider each have different loading and input requirements.

| Existing pattern | Inconsistency or gap | Design decision |
|---|---|---|
| Primary forest green, amber secondary, blue tertiary | White on amber has insufficient contrast for normal text | Retain amber for attention, use dark ink for labels |
| Fluid display tokens and 18px body | Extracted split headings lose word spaces | Preserve a complete accessible sentence |
| Surface hierarchy, zero large radii | Controls use rounded-md and local shadows | Separate editorial geometry from controls and floating panels |
| Column toggles and filter bars | Columns initially visible regardless of width | Retain an identity column and expose secondary data on demand |
| Hero storytelling and estimate graphics | Calculator source marks costs provisional | Obtain program-owner approval before showing estimates |
| Dedicated portal and admin loading views | Failure can resemble an empty staff list | Show explicit unavailable, empty and filtered states |
| Homepage fits all eight sampled widths | About, impact and financials overflow at 390 | Find outlying elements individually, preserve access to content |

### User journeys and workflow risks

| Audience | Entry → decision → outcome | Highest-cost misunderstanding |
|---|---|---|
| First-time visitor | Home → programs → detail → participate | Hero language obscures the next concrete action |
| Student or volunteer | Apply or get involved → identity and motivation → submit | Failure loses text or implies acceptance |
| Donor | Donation options → details → review → method → receipt | Receipt implies funds received before verification |
| Guest | Homestay → inquiry → booking/payment → portal history | Request, reservation and payment look interchangeable |
| Returning member | Login → dashboard → booking, donation or volunteer history | Deep-link context disappears on sign-in |
| Staff | Role gate → queue → filter → inspect → mutation → return | Unavailable actions, stale totals or lost list context slow triage |

### Visual direction and component contract

Use approved documentary photography with captions tied to place and program. Playfair Display carries editorial titles; Plus Jakarta Sans carries controls and reading text. Preserve forest #0f4c3a for primary actions, neutral #f9f9f8 for canvas, #111413 for text and blue #1a7fa8 for informational accents subject to contrast checks. Align page content to the existing 1280px cap and fluid 16–32px gutter. Build internal spacing from 4, 8, 12, 16, 24, 32 and 48px. Use 1px borders for static groups, a single elevated panel layer and a distinct modal scrim. Prefer a visible action label to an unexplained icon. Start with the shipped light theme. Require visible system-color outlines under forced colors.

### Browser evidence

[Home at 390px](docs/ui-ux-evidence/home390.png) · [Home at 1440px](docs/ui-ux-evidence/home1440.png) · [Donation entry at 390px](docs/ui-ux-evidence/donate390.png)

Single local Chrome observations below use 390×844, no CPU or network throttling, a fresh page and a 2.3s observation window after DOMContentLoaded. They provide a baseline for repeated measurements. INP and field percentiles are unverified.

| Route | LCP ms | CLS |
|---|---:|---:|
| / | 2368 | 0.000 |
| /impact | 2108 | 0.000 |
| /about/financials | 408 | 0.000 |
| /donate/flow | 312 | 0.000 |

## Phase 01 — Product experience audit and UX strategy

### STEP 001 — Map entry and exit points

**Phase** 01 · **Priority** P1 High · **Effort** Large · **Scope** Global  
**Affected locations** `src/shared/components/layout/Navbar.tsx`

**Current problem** — Public, donation, portal and admin have distinct shells.  
**User impact** — Unknown friction makes it easy to optimize the wrong interaction.  
**Target experience and detailed design specification** — Trace one entry, next action, back path and exit per page in the inventory.

**Technical implementation plan**

1. Trace the current consumer of `Navbar.tsx` and capture the existing case described above.
2. Trace one entry, next action, back path and exit per page in the inventory. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Current route inventory and isolated test fixtures.  
**Regression risks** — Task fixtures can accidentally perform real mutations; use synthetic test accounts and test mode.  
**Acceptance criteria and expected outcome** — Every listed route has a named audience and reachable parent.  
**Validation method** — Moderated task walkthrough. Record the acceptance result against this step.

### STEP 002 — Baseline the first visit

**Phase** 01 · **Priority** P1 High · **Effort** Medium · **Scope** Global  
**Affected locations** `src/features/Static/homepage/HomeHero.tsx`

**Current problem** — Hero changes line breaks between 390 and 768.  
**User impact** — Unknown friction makes it easy to optimize the wrong interaction.  
**Target experience and detailed design specification** — Record cold and warm runs with storage cleared and identical network profile.

**Technical implementation plan**

1. Trace the current consumer of `HomeHero.tsx` and capture the existing case described above.
2. Record cold and warm runs with storage cleared and identical network profile. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Current route inventory and isolated test fixtures.  
**Regression risks** — Task fixtures can accidentally perform real mutations; use synthetic test accounts and test mode.  
**Acceptance criteria and expected outcome** — Save first paint, hero paint and first usable CTA timestamps across three runs.  
**Validation method** — Moderated task walkthrough. Record the acceptance result against this step.

### STEP 003 — Observe donation abandonment

**Phase** 01 · **Priority** P1 High · **Effort** Large · **Scope** Global  
**Affected locations** `src/features/Entities/donations/components/ReviewSummary.tsx`

**Current problem** — Review sits between identity capture and payment selection.  
**User impact** — Unknown friction makes it easy to optimize the wrong interaction.  
**Target experience and detailed design specification** — Ask five first-time donors to reach test checkout unaided and explain what is charged.

**Technical implementation plan**

1. Trace the current consumer of `ReviewSummary.tsx` and capture the existing case described above.
2. Ask five first-time donors to reach test checkout unaided and explain what is charged. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Current route inventory and isolated test fixtures.  
**Regression risks** — Task fixtures can accidentally perform real mutations; use synthetic test accounts and test mode.  
**Acceptance criteria and expected outcome** — Record completion, backtracks and misunderstanding per participant.  
**Validation method** — Moderated task walkthrough. Record the acceptance result against this step.

### STEP 004 — Map staff tasks by permission

**Phase** 01 · **Priority** P1 High · **Effort** Large · **Scope** Global  
**Affected locations** `src/shared/components/admin/AdminSidebar.tsx`

**Current problem** — Navigation and server actions consume role through different layers.  
**User impact** — Unknown friction makes it easy to optimize the wrong interaction.  
**Target experience and detailed design specification** — Walk one manager and one admin through triage, edit and return using synthetic records.

**Technical implementation plan**

1. Trace the current consumer of `AdminSidebar.tsx` and capture the existing case described above.
2. Walk one manager and one admin through triage, edit and return using synthetic records. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Current route inventory and isolated test fixtures.  
**Regression risks** — Task fixtures can accidentally perform real mutations; use synthetic test accounts and test mode.  
**Acceptance criteria and expected outcome** — Each visible mutation is paired with its authorized role and denial screen.  
**Validation method** — Moderated task walkthrough. Record the acceptance result against this step.

### STEP 005 — Prioritize trust failures

**Phase** 01 · **Priority** P0 Critical · **Effort** Medium · **Scope** Global  
**Affected locations** `src/app/payment/local/components/KHQR.tsx`

**Current problem** — Local transfer surface presents a drawn payment graphic.  
**User impact** — Unknown friction makes it easy to optimize the wrong interaction.  
**Target experience and detailed design specification** — Gate local method visibility on verified receiving instructions and approved operational workflow.

**Technical implementation plan**

1. Trace the current consumer of `KHQR.tsx` and capture the existing case described above.
2. Gate local method visibility on verified receiving instructions and approved operational workflow. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Current route inventory and isolated test fixtures.  
**Regression risks** — Task fixtures can accidentally perform real mutations; use synthetic test accounts and test mode.  
**Acceptance criteria and expected outcome** — Unconfigured method offers no payable QR or account on selector or direct entry.  
**Validation method** — Moderated task walkthrough. Record the acceptance result against this step.

## Phase 02 — Visual identity and creative direction

### STEP 006 — Anchor the homepage in community work

**Phase** 02 · **Priority** P2 Medium · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/homepage/HomeHero.tsx`

**Current problem** — The homepage leads with a broad leadership promise.  
**User impact** — Visitors need to recognize and trust the organization before committing time or money.  
**Target experience and detailed design specification** — Pair one approved activity photograph with the program name and location and one program discovery link.

**Technical implementation plan**

1. Trace the current consumer of `HomeHero.tsx` and capture the existing case described above.
2. Pair one approved activity photograph with the program name and location and one program discovery link. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Changing editorial content can invalidate approved translations or image permissions.  
**Acceptance criteria and expected outcome** — A first-time visitor can identify the activity and open its program in one action.  
**Validation method** — Editorial review and mobile screenshot comparison. Record the acceptance result against this step.

### STEP 007 — Unify the organization signature

**Phase** 02 · **Priority** P2 Medium · **Effort** Small · **Scope** Module-specific  
**Affected locations** `src/shared/components/layout/Footer.tsx`

**Current problem** — Site and receipt templates use differing expansions of YAD.  
**User impact** — Visitors need to recognize and trust the organization before committing time or money.  
**Target experience and detailed design specification** — Obtain approved English and Khmer names and reuse the approved signature in footer, header and receipt.

**Technical implementation plan**

1. Trace the current consumer of `Footer.tsx` and capture the existing case described above.
2. Obtain approved English and Khmer names and reuse the approved signature in footer, header and receipt. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Changing editorial content can invalidate approved translations or image permissions.  
**Acceptance criteria and expected outcome** — The same approved name appears at discovery and after payment.  
**Validation method** — Editorial review and mobile screenshot comparison. Record the acceptance result against this step.

### STEP 008 — Use plain-language campaign headings

**Phase** 02 · **Priority** P2 Medium · **Effort** Small · **Scope** Module-specific  
**Affected locations** `src/features/Static/getInvole/GetInvolvedHero.tsx`

**Current problem** — The rendered invitation reads Mobilize Your Capital.  
**User impact** — Visitors need to recognize and trust the organization before committing time or money.  
**Target experience and detailed design specification** — Lead with volunteer and partner tasks and use editorial subheads for supporting context.

**Technical implementation plan**

1. Trace the current consumer of `GetInvolvedHero.tsx` and capture the existing case described above.
2. Lead with volunteer and partner tasks and use editorial subheads for supporting context. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Changing editorial content can invalidate approved translations or image permissions.  
**Acceptance criteria and expected outcome** — Participants can choose volunteering without interpreting fundraising vocabulary.  
**Validation method** — Editorial review and mobile screenshot comparison. Record the acceptance result against this step.

### STEP 009 — Art-direct partner recognition

**Phase** 02 · **Priority** P2 Medium · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/homepage/PartnerLogos.tsx`

**Current problem** — Logo strips and partner detail cards compete as brand surfaces.  
**User impact** — Visitors need to recognize and trust the organization before committing time or money.  
**Target experience and detailed design specification** — Use neutral tiles, equal optical logo height and full partner names as text.

**Technical implementation plan**

1. Trace the current consumer of `PartnerLogos.tsx` and capture the existing case described above.
2. Use neutral tiles, equal optical logo height and full partner names as text. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Changing editorial content can invalidate approved translations or image permissions.  
**Acceptance criteria and expected outcome** — Long names wrap and light logos remain legible on their approved background.  
**Validation method** — Editorial review and mobile screenshot comparison. Record the acceptance result against this step.

### STEP 010 — Distinguish testimony from claims

**Phase** 02 · **Priority** P2 Medium · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/homepage/CommunityVoices.tsx`

**Current problem** — Quotes and impact statistics are separate homepage modules.  
**User impact** — Visitors need to recognize and trust the organization before committing time or money.  
**Target experience and detailed design specification** — Attach approved attribution and program context to quotations and date quantitative claims separately.

**Technical implementation plan**

1. Trace the current consumer of `CommunityVoices.tsx` and capture the existing case described above.
2. Attach approved attribution and program context to quotations and date quantitative claims separately. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Changing editorial content can invalidate approved translations or image permissions.  
**Acceptance criteria and expected outcome** — Each displayed quote has approved attribution or an explicit consented anonymous credit.  
**Validation method** — Editorial review and mobile screenshot comparison. Record the acceptance result against this step.

## Phase 03 — Design system and design tokens

### STEP 011 — Inventory token consumers

**Phase** 03 · **Priority** P2 Medium · **Effort** Medium · **Scope** Global  
**Affected locations** `src/app/globals.css`

**Current problem** — Material-style semantic aliases coexist with local utility classes.  
**User impact** — Local variants force people to relearn familiar controls.  
**Target experience and detailed design specification** — Map computed colors, type and spacing on Button, DataTable and each shell before migrating.

**Technical implementation plan**

1. Trace the current consumer of `globals.css` and capture the existing case described above.
2. Map computed colors, type and spacing on Button, DataTable and each shell before migrating. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Changing shared defaults can alter unrelated consumers; compare every active variant.  
**Acceptance criteria and expected outcome** — Every shared primitive has a token owner and a before snapshot.  
**Validation method** — Computed-style inspection and primitive fixture comparison. Record the acceptance result against this step.

### STEP 012 — Define control geometry

**Phase** 03 · **Priority** P2 Medium · **Effort** Small · **Scope** Global  
**Affected locations** `src/shared/components/ui/Button.tsx`

**Current problem** — Theme sets several radii to zero while controls use rounded-md.  
**User impact** — Local variants force people to relearn familiar controls.  
**Target experience and detailed design specification** — Assign square editorial panels, 6px inputs/buttons and pill-only status chips via semantic radii.

**Technical implementation plan**

1. Trace the current consumer of `Button.tsx` and capture the existing case described above.
2. Assign square editorial panels, 6px inputs/buttons and pill-only status chips via semantic radii. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Changing shared defaults can alter unrelated consumers; compare every active variant.  
**Acceptance criteria and expected outcome** — Button, input and select match corner shape at normal and 200% zoom.  
**Validation method** — Computed-style inspection and primitive fixture comparison. Record the acceptance result against this step.

### STEP 013 — Separate density from typography

**Phase** 03 · **Priority** P2 Medium · **Effort** Medium · **Scope** Global  
**Affected locations** `src/shared/components/ui/DataTable.tsx`

**Current problem** — Column controls and rows have local padding classes.  
**User impact** — Local variants force people to relearn familiar controls.  
**Target experience and detailed design specification** — Define compact staff rows and comfortable public controls with independent inline/block padding tokens.

**Technical implementation plan**

1. Trace the current consumer of `DataTable.tsx` and capture the existing case described above.
2. Define compact staff rows and comfortable public controls with independent inline/block padding tokens. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Changing shared defaults can alter unrelated consumers; compare every active variant.  
**Acceptance criteria and expected outcome** — Compact mode keeps keyboard focus visible and touch actions at least 44px high.  
**Validation method** — Computed-style inspection and primitive fixture comparison. Record the acceptance result against this step.

### STEP 014 — Tokenize contextual surfaces

**Phase** 03 · **Priority** P2 Medium · **Effort** Medium · **Scope** Global  
**Affected locations** `src/shared/components/ui/Card.tsx`

**Current problem** — Palette provides five container levels plus surface variants.  
**User impact** — Local variants force people to relearn familiar controls.  
**Target experience and detailed design specification** — Assign page, inset and raised roles to existing surface colors and compare neighboring cards.

**Technical implementation plan**

1. Trace the current consumer of `Card.tsx` and capture the existing case described above.
2. Assign page, inset and raised roles to existing surface colors and compare neighboring cards. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Changing shared defaults can alter unrelated consumers; compare every active variant.  
**Acceptance criteria and expected outcome** — A three-level surface example renders consistently across portal and admin.  
**Validation method** — Computed-style inspection and primitive fixture comparison. Record the acceptance result against this step.

### STEP 015 — Govern theme support

**Phase** 03 · **Priority** P2 Medium · **Effort** Medium · **Scope** Global  
**Affected locations** `src/app/globals.css`

**Current problem** — Root layout explicitly sets light and theme tokens use fixed values.  
**User impact** — Local variants force people to relearn familiar controls.  
**Target experience and detailed design specification** — Document light as shipped baseline and add forced-colors overrides for selected and focus outlines.

**Technical implementation plan**

1. Trace the current consumer of `globals.css` and capture the existing case described above.
2. Document light as shipped baseline and add forced-colors overrides for selected and focus outlines. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Changing shared defaults can alter unrelated consumers; compare every active variant.  
**Acceptance criteria and expected outcome** — Every critical selected control is distinguishable in forced colors.  
**Validation method** — Computed-style inspection and primitive fixture comparison. Record the acceptance result against this step.

## Phase 04 — Typography and readability

### STEP 016 — Restore heading word boundaries

**Phase** 04 · **Priority** P1 High · **Effort** Small · **Scope** Module-specific  
**Affected locations** `src/shared/components/animations/TextReveal.tsx`

**Current problem** — Extracted mobile donor heading reads TheirPotential.YourCatalyst..  
**User impact** — Poor text presentation makes meaning harder to recover at a glance.  
**Target experience and detailed design specification** — Render the full semantic sentence once and hide decorative split spans from accessibility APIs.

**Technical implementation plan**

1. Trace the current consumer of `TextReveal.tsx` and capture the existing case described above.
2. Render the full semantic sentence once and hide decorative split spans from accessibility APIs. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Font metrics can change line breaks and control heights.  
**Acceptance criteria and expected outcome** — Accessible heading matches the edited sentence including spaces.  
**Validation method** — Text zoom and accessibility-tree inspection. Record the acceptance result against this step.

### STEP 017 — Separate reading and display measures

**Phase** 04 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/about/OurStory.tsx`

**Current problem** — Display serif and 18px body share expansive public containers.  
**User impact** — Poor text presentation makes meaning harder to recover at a glance.  
**Target experience and detailed design specification** — Cap continuous prose at 68ch and keep captions tied to their figure.

**Technical implementation plan**

1. Trace the current consumer of `OurStory.tsx` and capture the existing case described above.
2. Cap continuous prose at 68ch and keep captions tied to their figure. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Font metrics can change line breaks and control heights.  
**Acceptance criteria and expected outcome** — At 1440px body measure stays below 72ch without constraining images.  
**Validation method** — Text zoom and accessibility-tree inspection. Record the acceptance result against this step.

### STEP 018 — Support Khmer text shaping

**Phase** 04 · **Priority** P1 High · **Effort** Large · **Scope** Module-specific  
**Affected locations** `src/app/globals.css`

**Current problem** — Type tokens specify Latin families; Khmer dictionaries exist.  
**User impact** — Poor text presentation makes meaning harder to recover at a glance.  
**Target experience and detailed design specification** — Select a locally approved Khmer fallback, avoid uppercase tracking and test stacked glyphs with native readers.

**Technical implementation plan**

1. Trace the current consumer of `globals.css` and capture the existing case described above.
2. Select a locally approved Khmer fallback, avoid uppercase tracking and test stacked glyphs with native readers. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Font metrics can change line breaks and control heights.  
**Acceptance criteria and expected outcome** — Sample paragraphs and input labels have no clipped marks at 200% zoom.  
**Validation method** — Text zoom and accessibility-tree inspection. Record the acceptance result against this step.

### STEP 019 — Align monetary figures

**Phase** 04 · **Priority** P1 High · **Effort** Small · **Scope** Module-specific  
**Affected locations** `src/app/payment/components/PaymentSummary.tsx`

**Current problem** — Payment and donation summaries repeat currency values.  
**User impact** — Poor text presentation makes meaning harder to recover at a glance.  
**Target experience and detailed design specification** — Use locale currency formatting and tabular numerals with currency visible beside total.

**Technical implementation plan**

1. Trace the current consumer of `PaymentSummary.tsx` and capture the existing case described above.
2. Use locale currency formatting and tabular numerals with currency visible beside total. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Font metrics can change line breaks and control heights.  
**Acceptance criteria and expected outcome** — Fractional and six-digit totals align without wrapping the currency symbol alone.  
**Validation method** — Text zoom and accessibility-tree inspection. Record the acceptance result against this step.

### STEP 020 — Make labels legible in dense views

**Phase** 04 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/admin/data/FilterBar.tsx`

**Current problem** — Admin search uses compact utility typography.  
**User impact** — Poor text presentation makes meaning harder to recover at a glance.  
**Target experience and detailed design specification** — Set labels to 14px minimum, keep search instructions in persistent labels and allow two lines.

**Technical implementation plan**

1. Trace the current consumer of `FilterBar.tsx` and capture the existing case described above.
2. Set labels to 14px minimum, keep search instructions in persistent labels and allow two lines. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Font metrics can change line breaks and control heights.  
**Acceptance criteria and expected outcome** — At text-only zoom every filter still has a readable name.  
**Validation method** — Text zoom and accessibility-tree inspection. Record the acceptance result against this step.

## Phase 05 — Color, contrast, depth and visual hierarchy

### STEP 021 — Correct amber text contrast

**Phase** 05 · **Priority** P1 High · **Effort** Small · **Scope** Module-specific  
**Affected locations** `src/app/globals.css`

**Current problem** — White on secondary #e08c00 is a defined color pair.  
**User impact** — State or priority can disappear when perceptual cues are weak.  
**Target experience and detailed design specification** — Use dark amber-container ink for amber fills and measure default, hover and disabled separately.

**Technical implementation plan**

1. Trace the current consumer of `globals.css` and capture the existing case described above.
2. Use dark amber-container ink for amber fills and measure default, hover and disabled separately. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Changing one foreground can break contrast on an inverse background.  
**Acceptance criteria and expected outcome** — Enabled small text reaches 4.5 to 1 on every amber button.  
**Validation method** — Contrast calculation, forced-colors and grayscale inspection. Record the acceptance result against this step.

### STEP 022 — Encode status beyond hue

**Phase** 05 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/ui/Badge.tsx`

**Current problem** — Semantic success and warning reuse the brand palette.  
**User impact** — State or priority can disappear when perceptual cues are weak.  
**Target experience and detailed design specification** — Pair canonical status words with shape or icon and map only known workflow states.

**Technical implementation plan**

1. Trace the current consumer of `Badge.tsx` and capture the existing case described above.
2. Pair canonical status words with shape or icon and map only known workflow states. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Changing one foreground can break contrast on an inverse background.  
**Acceptance criteria and expected outcome** — Pending, confirmed and failed remain distinct in grayscale.  
**Validation method** — Contrast calculation, forced-colors and grayscale inspection. Record the acceptance result against this step.

### STEP 023 — Separate focus from selection

**Phase** 05 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/ui/Button.tsx`

**Current problem** — Shared focus ring uses the same primary color as fills.  
**User impact** — State or priority can disappear when perceptual cues are weak.  
**Target experience and detailed design specification** — Add offset and contextual inverse focus color for dark and photographed backgrounds.

**Technical implementation plan**

1. Trace the current consumer of `Button.tsx` and capture the existing case described above.
2. Add offset and contextual inverse focus color for dark and photographed backgrounds. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Changing one foreground can break contrast on an inverse background.  
**Acceptance criteria and expected outcome** — Tab focus stays visible on primary buttons and dark headers at 3 to 1.  
**Validation method** — Contrast calculation, forced-colors and grayscale inspection. Record the acceptance result against this step.

### STEP 024 — Reserve depth for overlays

**Phase** 05 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/ui/Dialog.tsx`

**Current problem** — Tables and overlays both use shadows.  
**User impact** — State or priority can disappear when perceptual cues are weak.  
**Target experience and detailed design specification** — Use borders on static panels, one shadow on floating menus and a scrim only on modal dialogs.

**Technical implementation plan**

1. Trace the current consumer of `Dialog.tsx` and capture the existing case described above.
2. Use borders on static panels, one shadow on floating menus and a scrim only on modal dialogs. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Changing one foreground can break contrast on an inverse background.  
**Acceptance criteria and expected outcome** — An open menu reads above its table in light mode and high contrast.  
**Validation method** — Contrast calculation, forced-colors and grayscale inspection. Record the acceptance result against this step.

### STEP 025 — Make chart series distinguishable

**Phase** 05 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/financials/charts/AllocationDonut.tsx`

**Current problem** — Allocation chart communicates category by segment.  
**User impact** — State or priority can disappear when perceptual cues are weak.  
**Target experience and detailed design specification** — Pair ordered legend with amounts and patterns or direct labels for adjacent similar segments.

**Technical implementation plan**

1. Trace the current consumer of `AllocationDonut.tsx` and capture the existing case described above.
2. Pair ordered legend with amounts and patterns or direct labels for adjacent similar segments. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Changing one foreground can break contrast on an inverse background.  
**Acceptance criteria and expected outcome** — Each share can be identified without matching colors.  
**Validation method** — Contrast calculation, forced-colors and grayscale inspection. Record the acceptance result against this step.

## Phase 06 — Layout, spacing, alignment and composition

### STEP 026 — Align public page gutters

**Phase** 06 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/layout/SectionContainer.tsx`, `src/shared/components/ui/SectionContainer.tsx`

**Current problem** — Two SectionContainer implementations exist alongside page-local layouts.  
**User impact** — Content outside a readable grid increases scanning and scrolling effort.  
**Target experience and detailed design specification** — Trace consumers then consolidate only matching layout contracts around existing fluid gutter.

**Technical implementation plan**

1. Trace the current consumer of `SectionContainer.tsx` and capture the existing case described above.
2. Trace consumers then consolidate only matching layout contracts around existing fluid gutter. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Constraining the page can clip sticky elements, menus or long content.  
**Acceptance criteria and expected outcome** — Header, heading and content start align within 2px on sampled public routes.  
**Validation method** — Playwright bounding-box and screenshot comparison. Record the acceptance result against this step.

### STEP 027 — Set a reading rhythm

**Phase** 06 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/programs/components/ProgramsHero.tsx`

**Current problem** — Program detail pages share topic but own their section composition.  
**User impact** — Content outside a readable grid increases scanning and scrolling effort.  
**Target experience and detailed design specification** — Use one title-to-summary gap, a larger section gap and narrower narrative column.

**Technical implementation plan**

1. Trace the current consumer of `ProgramsHero.tsx` and capture the existing case described above.
2. Use one title-to-summary gap, a larger section gap and narrower narrative column. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Constraining the page can clip sticky elements, menus or long content.  
**Acceptance criteria and expected outcome** — Three program detail pages share heading and section alignment at 768 and 1440.  
**Validation method** — Playwright bounding-box and screenshot comparison. Record the acceptance result against this step.

### STEP 028 — Keep financial charts in their grid

**Phase** 06 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/financials/charts/GrowthBarChart.tsx`

**Current problem** — Financials overflowed by 98px at 390.  
**User impact** — Content outside a readable grid increases scanning and scrolling effort.  
**Target experience and detailed design specification** — Inspect widest child, apply min-width zero to grid tracks and switch axis density at narrow widths.

**Technical implementation plan**

1. Trace the current consumer of `GrowthBarChart.tsx` and capture the existing case described above.
2. Inspect widest child, apply min-width zero to grid tracks and switch axis density at narrow widths. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Constraining the page can clip sticky elements, menus or long content.  
**Acceptance criteria and expected outcome** — Financials document width equals viewport at 320 through 768.  
**Validation method** — Playwright bounding-box and screenshot comparison. Record the acceptance result against this step.

### STEP 029 — Constrain the impact canvas

**Phase** 06 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/impact/CambodiaImpactMap/CambodiaImpactMap.tsx`

**Current problem** — Impact overflowed by 706px at 390.  
**User impact** — Content outside a readable grid increases scanning and scrolling effort.  
**Target experience and detailed design specification** — Measure map, timeline and chart bounds separately; contain wide visuals locally and stack their descriptions.

**Technical implementation plan**

1. Trace the current consumer of `CambodiaImpactMap.tsx` and capture the existing case described above.
2. Measure map, timeline and chart bounds separately; contain wide visuals locally and stack their descriptions. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Constraining the page can clip sticky elements, menus or long content.  
**Acceptance criteria and expected outcome** — Impact has no page-wide horizontal scroll and every province remains reachable.  
**Validation method** — Playwright bounding-box and screenshot comparison. Record the acceptance result against this step.

### STEP 030 — Organize administrative page headers

**Phase** 06 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/admin/layout/AdminPageHeader.tsx`

**Current problem** — Different admin modules supply different header actions.  
**User impact** — Content outside a readable grid increases scanning and scrolling effort.  
**Target experience and detailed design specification** — Put title and record count first, filter context below and one usable primary action at end.

**Technical implementation plan**

1. Trace the current consumer of `AdminPageHeader.tsx` and capture the existing case described above.
2. Put title and record count first, filter context below and one usable primary action at end. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Constraining the page can clip sticky elements, menus or long content.  
**Acceptance criteria and expected outcome** — At 320px actions wrap below title and never cover a filter.  
**Validation method** — Playwright bounding-box and screenshot comparison. Record the acceptance result against this step.

## Phase 07 — Information architecture and navigation

### STEP 031 — Reorganize public wayfinding

**Phase** 07 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/layout/Navbar.tsx`

**Current problem** — Program, organization and participation routes branch several levels deep.  
**User impact** — Changing context can leave people unsure where to continue.  
**Target experience and detailed design specification** — Group links by visitor intent and give each group a reachable overview.

**Technical implementation plan**

1. Trace the current consumer of `Navbar.tsx` and capture the existing case described above.
2. Group links by visitor intent and give each group a reachable overview. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Changing links can discard query parameters or circumvent normal return behavior.  
**Acceptance criteria and expected outcome** — Each listed public detail family is reachable within three navigation choices.  
**Validation method** — Keyboard and browser-history walkthrough. Record the acceptance result against this step.

### STEP 032 — Preserve list context on profile return

**Phase** 07 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Entities/members/components/MemberProfile.tsx`

**Current problem** — Resident, alumni and governance details have distinct parent listings.  
**User impact** — Changing context can leave people unsure where to continue.  
**Target experience and detailed design specification** — Derive breadcrumb parent from actual route family and preserve valid list query on return.

**Technical implementation plan**

1. Trace the current consumer of `MemberProfile.tsx` and capture the existing case described above.
2. Derive breadcrumb parent from actual route family and preserve valid list query on return. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Changing links can discard query parameters or circumvent normal return behavior.  
**Acceptance criteria and expected outcome** — Opening and returning from each profile restores its original list.  
**Validation method** — Keyboard and browser-history walkthrough. Record the acceptance result against this step.

### STEP 033 — Expose current portal destination

**Phase** 07 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/app/(portal)/portal/components/PortalHeader.tsx`

**Current problem** — Portal has dashboard, bookings, donations and volunteer views.  
**User impact** — Changing context can leave people unsure where to continue.  
**Target experience and detailed design specification** — Mark one current nav item with aria-current and a persistent indicator across widths.

**Technical implementation plan**

1. Trace the current consumer of `PortalHeader.tsx` and capture the existing case described above.
2. Mark one current nav item with aria-current and a persistent indicator across widths. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Changing links can discard query parameters or circumvent normal return behavior.  
**Acceptance criteria and expected outcome** — Exactly one current destination is announced on each portal page.  
**Validation method** — Keyboard and browser-history walkthrough. Record the acceptance result against this step.

### STEP 034 — Show progress through checkout

**Phase** 07 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Entities/donations/components/ProgressIndicator.tsx`

**Current problem** — Draft, review and method selection span separate pages.  
**User impact** — Changing context can leave people unsure where to continue.  
**Target experience and detailed design specification** — Label completed and current steps, permit back navigation only to valid draft stages.

**Technical implementation plan**

1. Trace the current consumer of `ProgressIndicator.tsx` and capture the existing case described above.
2. Label completed and current steps, permit back navigation only to valid draft stages. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Changing links can discard query parameters or circumvent normal return behavior.  
**Acceptance criteria and expected outcome** — Going back from review retains entered amount and shows the correct current step.  
**Validation method** — Keyboard and browser-history walkthrough. Record the acceptance result against this step.

### STEP 035 — Keep footer links actionable

**Phase** 07 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/layout/Footer.tsx`

**Current problem** — Public report and informational routes coexist with placeholder links in editorial pages.  
**User impact** — Changing context can leave people unsure where to continue.  
**Target experience and detailed design specification** — Audit internal destinations with a link crawler and replace missing resources with plain availability text.

**Technical implementation plan**

1. Trace the current consumer of `Footer.tsx` and capture the existing case described above.
2. Audit internal destinations with a link crawler and replace missing resources with plain availability text. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Changing links can discard query parameters or circumvent normal return behavior.  
**Acceptance criteria and expected outcome** — All navigational footer links resolve and no resource link points to a bare hash.  
**Validation method** — Keyboard and browser-history walkthrough. Record the acceptance result against this step.

## Phase 08 — Shared component library and consistency

### STEP 036 — Unify button semantics

**Phase** 08 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/ui/Button.tsx`

**Current problem** — Shared primitive coexists with native page-specific button styling.  
**User impact** — Equivalent controls can respond differently across tasks.  
**Target experience and detailed design specification** — Migrate actions by purpose, preserving submit type and link navigation semantics.

**Technical implementation plan**

1. Trace the current consumer of `Button.tsx` and capture the existing case described above.
2. Migrate actions by purpose, preserving submit type and link navigation semantics. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Changing markup can break form submission, refs or focus restoration.  
**Acceptance criteria and expected outcome** — Enter on links and Space on actions each perform exactly one intended operation.  
**Validation method** — Component interaction test and keyboard walkthrough. Record the acceptance result against this step.

### STEP 037 — Share authentication field presentation

**Phase** 08 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Entities/auth/components/LoginForm.tsx`

**Current problem** — RegisterForm and LoginForm each define their own field UI.  
**User impact** — Equivalent controls can respond differently across tasks.  
**Target experience and detailed design specification** — Move common label, hint and error markup to FormField while retaining autocomplete distinctions.

**Technical implementation plan**

1. Trace the current consumer of `LoginForm.tsx` and capture the existing case described above.
2. Move common label, hint and error markup to FormField while retaining autocomplete distinctions. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Changing markup can break form submission, refs or focus restoration.  
**Acceptance criteria and expected outcome** — Login and registration fields have matching feedback and password-manager behavior.  
**Validation method** — Component interaction test and keyboard walkthrough. Record the acceptance result against this step.

### STEP 038 — Standardize modal dismissal

**Phase** 08 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/admin/feedback/ConfirmationDialog.tsx`

**Current problem** — Shared dialog and feature-local edit/delete modals coexist.  
**User impact** — Equivalent controls can respond differently across tasks.  
**Target experience and detailed design specification** — Use existing dialog primitive for title, focus containment, Escape and trigger restoration.

**Technical implementation plan**

1. Trace the current consumer of `ConfirmationDialog.tsx` and capture the existing case described above.
2. Use existing dialog primitive for title, focus containment, Escape and trigger restoration. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Changing markup can break form submission, refs or focus restoration.  
**Acceptance criteria and expected outcome** — Keyboard-only users can open, cancel and resume at the initiating row.  
**Validation method** — Component interaction test and keyboard walkthrough. Record the acceptance result against this step.

### STEP 039 — Make pagination preserve filters

**Phase** 08 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/ui/Pagination.tsx`

**Current problem** — DataTable has its own count/page contract and a shared pagination primitive exists.  
**User impact** — Equivalent controls can respond differently across tasks.  
**Target experience and detailed design specification** — Merge current query parameters into page links and reset page when filter changes.

**Technical implementation plan**

1. Trace the current consumer of `Pagination.tsx` and capture the existing case described above.
2. Merge current query parameters into page links and reset page when filter changes. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Changing markup can break form submission, refs or focus restoration.  
**Acceptance criteria and expected outcome** — Next, previous and browser Back retain the applied search term.  
**Validation method** — Component interaction test and keyboard walkthrough. Record the acceptance result against this step.

### STEP 040 — Make summary metrics reusable

**Phase** 08 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/portal/data/SummaryCard.tsx`

**Current problem** — Portal summary cards and staff stat cards present related values.  
**User impact** — Equivalent controls can respond differently across tasks.  
**Target experience and detailed design specification** — Share number formatting and label order while retaining role-specific links and density.

**Technical implementation plan**

1. Trace the current consumer of `SummaryCard.tsx` and capture the existing case described above.
2. Share number formatting and label order while retaining role-specific links and density. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Changing markup can break form submission, refs or focus restoration.  
**Acceptance criteria and expected outcome** — A zero, unknown value and real total render distinctly in both shells.  
**Validation method** — Component interaction test and keyboard walkthrough. Record the acceptance result against this step.

## Phase 09 — Page-level and module-level experience

### STEP 041 — Differentiate program options

**Phase** 09 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/homepage/ProgramCards.tsx`

**Current problem** — Overview leads to three distinct program detail routes.  
**User impact** — A page can imply an outcome or next step the workflow cannot deliver.  
**Target experience and detailed design specification** — Show intended participants, activity and next step in the same order on each card.

**Technical implementation plan**

1. Trace the current consumer of `ProgramCards.tsx` and capture the existing case described above.
2. Show intended participants, activity and next step in the same order on each card. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 031.  
**Regression risks** — UI promises must match the current server lifecycle and published resources.  
**Acceptance criteria and expected outcome** — A visitor can distinguish food support, community schools and residential leadership before clicking.  
**Validation method** — Staging journey walkthrough with representative records. Record the acceptance result against this step.

### STEP 042 — Keep reports discoverable

**Phase** 09 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/app/(admin)/admin/reports/components/UploadForm.tsx`

**Current problem** — Public report and financial pages depend on staff-published report assets.  
**User impact** — A page can imply an outcome or next step the workflow cannot deliver.  
**Target experience and detailed design specification** — Expose year, title, format and a working download only for published assets.

**Technical implementation plan**

1. Trace the current consumer of `UploadForm.tsx` and capture the existing case described above.
2. Expose year, title, format and a working download only for published assets. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 031.  
**Regression risks** — UI promises must match the current server lifecycle and published resources.  
**Acceptance criteria and expected outcome** — A staged published report opens from public listing and an absent file has no dead link.  
**Validation method** — Staging journey walkthrough with representative records. Record the acceptance result against this step.

### STEP 043 — Clarify homestay booking boundaries

**Phase** 09 · **Priority** P0 Critical · **Effort** Large · **Scope** Module-specific  
**Affected locations** `src/features/Entities/bookings/BookingSection.tsx`

**Current problem** — Booking UI includes local card-number, expiry and security-code prompts.  
**User impact** — A page can imply an outcome or next step the workflow cannot deliver.  
**Target experience and detailed design specification** — Trace reachable booking entry and use only approved payment handoff; label inquiry separately from confirmation.

**Technical implementation plan**

1. Trace the current consumer of `BookingSection.tsx` and capture the existing case described above.
2. Trace reachable booking entry and use only approved payment handoff; label inquiry separately from confirmation. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 031.  
**Regression risks** — UI promises must match the current server lifecycle and published resources.  
**Acceptance criteria and expected outcome** — No bespoke card field is reachable and submitting inquiry never claims payment.  
**Validation method** — Staging journey walkthrough with representative records. Record the acceptance result against this step.

### STEP 044 — Give returning members a next action

**Phase** 09 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/dashboard/components/UserDashboard.tsx`

**Current problem** — Separate histories exist for bookings, donations and volunteering.  
**User impact** — A page can imply an outcome or next step the workflow cannot deliver.  
**Target experience and detailed design specification** — Prioritize one actionable pending item, then dated recent activity linking to the correct history.

**Technical implementation plan**

1. Trace the current consumer of `UserDashboard.tsx` and capture the existing case described above.
2. Prioritize one actionable pending item, then dated recent activity linking to the correct history. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 031.  
**Regression risks** — UI promises must match the current server lifecycle and published resources.  
**Acceptance criteria and expected outcome** — Fixtures for first-time and returning members show different useful actions.  
**Validation method** — Staging journey walkthrough with representative records. Record the acceptance result against this step.

### STEP 045 — Align staff triage screens

**Phase** 09 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/app/(admin)/admin/applications/ApplicationsTable.tsx`

**Current problem** — Applications, inquiries and volunteers use separate management pages.  
**User impact** — A page can imply an outcome or next step the workflow cannot deliver.  
**Target experience and detailed design specification** — Group queue state, submission date and allowed next action in consistent order.

**Technical implementation plan**

1. Trace the current consumer of `ApplicationsTable.tsx` and capture the existing case described above.
2. Group queue state, submission date and allowed next action in consistent order. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 031.  
**Regression risks** — UI promises must match the current server lifecycle and published resources.  
**Acceptance criteria and expected outcome** — Staff can locate oldest pending item and return to the same filtered queue.  
**Validation method** — Staging journey walkthrough with representative records. Record the acceptance result against this step.

## Phase 10 — Forms, input controls and validation

### STEP 046 — Explain payable amount boundaries

**Phase** 10 · **Priority** P1 High · **Effort** Small · **Scope** Module-specific  
**Affected locations** `src/features/Entities/donations/components/DonationOptions.tsx`

**Current problem** — Preset options lead to a custom amount flow subject to server limits.  
**User impact** — Unclear feedback costs users time re-entering information.  
**Target experience and detailed design specification** — Show USD, minimum and maximum beside custom control; mirror authoritative validation.

**Technical implementation plan**

1. Trace the current consumer of `DonationOptions.tsx` and capture the existing case described above.
2. Show USD, minimum and maximum beside custom control; mirror authoritative validation. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — Validation changes can reject existing valid input or submit twice.  
**Acceptance criteria and expected outcome** — Zero, below minimum, maximum and above maximum yield matching client/server outcomes.  
**Validation method** — Browser form tests with invalid and delayed responses. Record the acceptance result against this step.

### STEP 047 — Focus the first invalid field

**Phase** 10 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/app/(main)/contact/ContactForm.tsx`

**Current problem** — Contact gathers identity, topic and message in one form.  
**User impact** — Unclear feedback costs users time re-entering information.  
**Target experience and detailed design specification** — Associate inline errors through describedby and focus first invalid field after failed submit.

**Technical implementation plan**

1. Trace the current consumer of `ContactForm.tsx` and capture the existing case described above.
2. Associate inline errors through describedby and focus first invalid field after failed submit. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — Validation changes can reject existing valid input or submit twice.  
**Acceptance criteria and expected outcome** — Submitting two invalid fields announces both and preserves valid entries.  
**Validation method** — Browser form tests with invalid and delayed responses. Record the acceptance result against this step.

### STEP 048 — Preserve application drafts safely

**Phase** 10 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/app/(main)/apply/page.tsx`

**Current problem** — Application collects contact details and motivation across several controls.  
**User impact** — Unclear feedback costs users time re-entering information.  
**Target experience and detailed design specification** — Retain unsent values within current form session and warn on leaving a dirty form.

**Technical implementation plan**

1. Trace the current consumer of `page.tsx` and capture the existing case described above.
2. Retain unsent values within current form session and warn on leaving a dirty form. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — Validation changes can reject existing valid input or submit twice.  
**Acceptance criteria and expected outcome** — Network failure keeps inputs editable and successful submit clears the draft.  
**Validation method** — Browser form tests with invalid and delayed responses. Record the acceptance result against this step.

### STEP 049 — Prevent accidental duplicate signup

**Phase** 10 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/ui/NewsletterSignup.tsx`

**Current problem** — Newsletter signup initiates a separate asynchronous request.  
**User impact** — Unclear feedback costs users time re-entering information.  
**Target experience and detailed design specification** — Disable repeated submission while pending and place final status beside the email field.

**Technical implementation plan**

1. Trace the current consumer of `NewsletterSignup.tsx` and capture the existing case described above.
2. Disable repeated submission while pending and place final status beside the email field. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — Validation changes can reject existing valid input or submit twice.  
**Acceptance criteria and expected outcome** — Double-click yields one request and failure restores input focus.  
**Validation method** — Browser form tests with invalid and delayed responses. Record the acceptance result against this step.

### STEP 050 — Validate report uploads in context

**Phase** 10 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/app/(admin)/admin/reports/components/UploadForm.tsx`

**Current problem** — Report upload combines title, year and file selection.  
**User impact** — Unclear feedback costs users time re-entering information.  
**Target experience and detailed design specification** — Show accepted type and service size limit before selection and distinguish file errors from save errors.

**Technical implementation plan**

1. Trace the current consumer of `UploadForm.tsx` and capture the existing case described above.
2. Show accepted type and service size limit before selection and distinguish file errors from save errors. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — Validation changes can reject existing valid input or submit twice.  
**Acceptance criteria and expected outcome** — Unsupported file leaves title and year intact with a specific correction.  
**Validation method** — Browser form tests with invalid and delayed responses. Record the acceptance result against this step.

## Phase 11 — Data tables, dashboards and visualization

### STEP 051 — Protect table identity columns

**Phase** 11 · **Priority** P2 Medium · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/ui/DataTable.tsx`

**Current problem** — Visibility initializes all columns and toggle permits hiding optional columns.  
**User impact** — Staff and supporters can misinterpret records or their aggregates.  
**Target experience and detailed design specification** — Require a non-hideable identity column and preserve it when hiding all optional fields.

**Technical implementation plan**

1. Trace the current consumer of `DataTable.tsx` and capture the existing case described above.
2. Require a non-hideable identity column and preserve it when hiding all optional fields. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 038.  
**Regression risks** — Filtering and totals must use the same dataset and period as the underlying query.  
**Acceptance criteria and expected outcome** — Each row remains identifiable and empty colSpan is always positive.  
**Validation method** — Seeded list and chart fixture comparison. Record the acceptance result against this step.

### STEP 052 — Make filter state explicit

**Phase** 11 · **Priority** P2 Medium · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/admin/data/FilterBar.tsx`

**Current problem** — Staff filter inputs compete with independent list pagination.  
**User impact** — Staff and supporters can misinterpret records or their aggregates.  
**Target experience and detailed design specification** — Reflect applied filters as removable named chips with one clear-all action.

**Technical implementation plan**

1. Trace the current consumer of `FilterBar.tsx` and capture the existing case described above.
2. Reflect applied filters as removable named chips with one clear-all action. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 038.  
**Regression risks** — Filtering and totals must use the same dataset and period as the underlying query.  
**Acceptance criteria and expected outcome** — Clear-all returns page one and removes only list filters.  
**Validation method** — Seeded list and chart fixture comparison. Record the acceptance result against this step.

### STEP 053 — Define dashboard metric periods

**Phase** 11 · **Priority** P2 Medium · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/dashboard/components/AdminDashboard.tsx`

**Current problem** — Staff dashboard presents totals alongside time-related measures.  
**User impact** — Staff and supporters can misinterpret records or their aggregates.  
**Target experience and detailed design specification** — Show period and timezone with each aggregate and bind period controls to supported queries.

**Technical implementation plan**

1. Trace the current consumer of `AdminDashboard.tsx` and capture the existing case described above.
2. Show period and timezone with each aggregate and bind period controls to supported queries. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 038.  
**Regression risks** — Filtering and totals must use the same dataset and period as the underlying query.  
**Acceptance criteria and expected outcome** — Same month in two different years yields separately labeled fixtures.  
**Validation method** — Seeded list and chart fixture comparison. Record the acceptance result against this step.

### STEP 054 — Provide chart data alternatives

**Phase** 11 · **Priority** P2 Medium · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/financials/charts/EfficiencyBars.tsx`

**Current problem** — Financial efficiency values are visualized in bars.  
**User impact** — Staff and supporters can misinterpret records or their aggregates.  
**Target experience and detailed design specification** — Render a compact accessible data table with category, value, unit and source period.

**Technical implementation plan**

1. Trace the current consumer of `EfficiencyBars.tsx` and capture the existing case described above.
2. Render a compact accessible data table with category, value, unit and source period. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 038.  
**Regression risks** — Filtering and totals must use the same dataset and period as the underlying query.  
**Acceptance criteria and expected outcome** — All values visible in chart can be read in document order without hovering.  
**Validation method** — Seeded list and chart fixture comparison. Record the acceptance result against this step.

### STEP 055 — Explain impact estimates

**Phase** 11 · **Priority** P2 Medium · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/impact/DonorCalculator.tsx`

**Current problem** — Source flags program costs for replacement with verified values.  
**User impact** — Staff and supporters can misinterpret records or their aggregates.  
**Target experience and detailed design specification** — Publish dated cost assumptions alongside estimate or suppress numeric output until approved.

**Technical implementation plan**

1. Trace the current consumer of `DonorCalculator.tsx` and capture the existing case described above.
2. Publish dated cost assumptions alongside estimate or suppress numeric output until approved. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 038.  
**Regression risks** — Filtering and totals must use the same dataset and period as the underlying query.  
**Acceptance criteria and expected outcome** — Changing amount recalculates from displayed basis and no estimate reads as a guaranteed outcome.  
**Validation method** — Seeded list and chart fixture comparison. Record the acceptance result against this step.

## Phase 12 — Graphics, iconography and illustrations

### STEP 056 — Normalize action icons

**Phase** 12 · **Priority** P2 Medium · **Effort** Small · **Scope** Module-specific  
**Affected locations** `src/shared/components/ui/DataTable.tsx`

**Current problem** — Material Symbols ligatures appear alongside Lucide dependency.  
**User impact** — Unclear imagery can remove identity, meaning or context.  
**Target experience and detailed design specification** — Use existing icon set at 16px inline and 20px in controls with consistent optical padding.

**Technical implementation plan**

1. Trace the current consumer of `DataTable.tsx` and capture the existing case described above.
2. Use existing icon set at 16px inline and 20px in controls with consistent optical padding. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 006.  
**Regression risks** — Fallback assets must preserve accessible names, aspect ratio and publication consent.  
**Acceptance criteria and expected outcome** — No icon name appears as fallback text when external fonts fail.  
**Validation method** — Browser image failure and keyboard checks. Record the acceptance result against this step.

### STEP 057 — Repair missing event imagery

**Phase** 12 · **Priority** P2 Medium · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Entities/events/components/EventGrid.tsx`

**Current problem** — Event page falls back to placeholder.jpg.  
**User impact** — Unclear imagery can remove identity, meaning or context.  
**Target experience and detailed design specification** — Use a bundled, dimensioned editorial fallback with empty alt when the card title conveys all meaning.

**Technical implementation plan**

1. Trace the current consumer of `EventGrid.tsx` and capture the existing case described above.
2. Use a bundled, dimensioned editorial fallback with empty alt when the card title conveys all meaning. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 006.  
**Regression risks** — Fallback assets must preserve accessible names, aspect ratio and publication consent.  
**Acceptance criteria and expected outcome** — Missing and broken URLs both produce a stable readable event card.  
**Validation method** — Browser image failure and keyboard checks. Record the acceptance result against this step.

### STEP 058 — Credit community photography

**Phase** 12 · **Priority** P2 Medium · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Entities/members/components/TeamMemberCard.tsx`

**Current problem** — Member portraits appear across resident and alumni pages.  
**User impact** — Unclear imagery can remove identity, meaning or context.  
**Target experience and detailed design specification** — Use approved crops with face-safe focal points, meaningful names and a neutral initials fallback.

**Technical implementation plan**

1. Trace the current consumer of `TeamMemberCard.tsx` and capture the existing case described above.
2. Use approved crops with face-safe focal points, meaningful names and a neutral initials fallback. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 006.  
**Regression risks** — Fallback assets must preserve accessible names, aspect ratio and publication consent.  
**Acceptance criteria and expected outcome** — Portrait failure reveals identity without exposing private fields.  
**Validation method** — Browser image failure and keyboard checks. Record the acceptance result against this step.

### STEP 059 — Make geographic data navigable

**Phase** 12 · **Priority** P2 Medium · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/impact/CambodiaImpactMap/ProvinceStatsPanel.tsx`

**Current problem** — Province panel depends on map selection.  
**User impact** — Unclear imagery can remove identity, meaning or context.  
**Target experience and detailed design specification** — Place a named province selector adjacent to map and share selected province state.

**Technical implementation plan**

1. Trace the current consumer of `ProvinceStatsPanel.tsx` and capture the existing case described above.
2. Place a named province selector adjacent to map and share selected province state. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 006.  
**Regression risks** — Fallback assets must preserve accessible names, aspect ratio and publication consent.  
**Acceptance criteria and expected outcome** — Selecting the same province via shape or keyboard list shows identical metrics.  
**Validation method** — Browser image failure and keyboard checks. Record the acceptance result against this step.

### STEP 060 — Make organizational relationships readable

**Phase** 12 · **Priority** P2 Medium · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Entities/members/components/OrgChartTree.tsx`

**Current problem** — Governance uses an organizational tree.  
**User impact** — Unclear imagery can remove identity, meaning or context.  
**Target experience and detailed design specification** — Use nested semantic lists and visible role labels; switch connectors to indentation on small screens.

**Technical implementation plan**

1. Trace the current consumer of `OrgChartTree.tsx` and capture the existing case described above.
2. Use nested semantic lists and visible role labels; switch connectors to indentation on small screens. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 006.  
**Regression risks** — Fallback assets must preserve accessible names, aspect ratio and publication consent.  
**Acceptance criteria and expected outcome** — Reporting relationships remain understandable with styling disabled.  
**Validation method** — Browser image failure and keyboard checks. Record the acceptance result against this step.

## Phase 13 — Animation, motion and transitions

### STEP 061 — Define motion timing tiers

**Phase** 13 · **Priority** P2 Medium · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/layout/PageTransition.tsx`

**Current problem** — Page transitions and button press effects have independent durations.  
**User impact** — Motion can delay access or obscure information.  
**Target experience and detailed design specification** — Create CSS durations of 100ms feedback, 180ms overlay, 260ms editorial with ease-out entry.

**Technical implementation plan**

1. Trace the current consumer of `PageTransition.tsx` and capture the existing case described above.
2. Create CSS durations of 100ms feedback, 180ms overlay, 260ms editorial with ease-out entry. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Hidden initial states can persist after interruption or unmount.  
**Acceptance criteria and expected outcome** — No normal control waits for page entrance animation to accept input.  
**Validation method** — Reduced-motion emulation and DevTools animation trace. Record the acceptance result against this step.

### STEP 062 — Keep reveal content readable on failure

**Phase** 13 · **Priority** P2 Medium · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/animations/RevealOnScroll.tsx`

**Current problem** — Content can depend on GSAP-triggered reveals.  
**User impact** — Motion can delay access or obscure information.  
**Target experience and detailed design specification** — Default content to visible and apply hidden start state only after successful enhancement.

**Technical implementation plan**

1. Trace the current consumer of `RevealOnScroll.tsx` and capture the existing case described above.
2. Default content to visible and apply hidden start state only after successful enhancement. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Hidden initial states can persist after interruption or unmount.  
**Acceptance criteria and expected outcome** — Disable JS or interrupt initialization and body copy stays visible.  
**Validation method** — Reduced-motion emulation and DevTools animation trace. Record the acceptance result against this step.

### STEP 063 — Respect native scrolling preferences

**Phase** 13 · **Priority** P2 Medium · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/lib/animations/lenis-provider.tsx`

**Current problem** — Smooth scrolling is integrated through a provider.  
**User impact** — Motion can delay access or obscure information.  
**Target experience and detailed design specification** — Bypass smoothing under reduced motion and preserve native anchor and keyboard behavior.

**Technical implementation plan**

1. Trace the current consumer of `lenis-provider.tsx` and capture the existing case described above.
2. Bypass smoothing under reduced motion and preserve native anchor and keyboard behavior. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Hidden initial states can persist after interruption or unmount.  
**Acceptance criteria and expected outcome** — Home, End, hash navigation and modal scroll work with preference on and off.  
**Validation method** — Reduced-motion emulation and DevTools animation trace. Record the acceptance result against this step.

### STEP 064 — Bound sequential entrances

**Phase** 13 · **Priority** P2 Medium · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/animations/StaggerGroup.tsx`

**Current problem** — Repeated cards can animate as a group.  
**User impact** — Motion can delay access or obscure information.  
**Target experience and detailed design specification** — Cap total stagger to 240ms, reveal focused items immediately and skip repeated entrances on list edits.

**Technical implementation plan**

1. Trace the current consumer of `StaggerGroup.tsx` and capture the existing case described above.
2. Cap total stagger to 240ms, reveal focused items immediately and skip repeated entrances on list edits. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Hidden initial states can persist after interruption or unmount.  
**Acceptance criteria and expected outcome** — Last card is actionable immediately and filtering never replays the full group.  
**Validation method** — Reduced-motion emulation and DevTools animation trace. Record the acceptance result against this step.

### STEP 065 — Make animated counters truthful

**Phase** 13 · **Priority** P2 Medium · **Effort** Small · **Scope** Module-specific  
**Affected locations** `src/shared/components/animations/AnimatedCounter.tsx`

**Current problem** — Animated totals appear as changing values.  
**User impact** — Motion can delay access or obscure information.  
**Target experience and detailed design specification** — Expose final number as stable text and animate an aria-hidden duplicate only when motion allowed.

**Technical implementation plan**

1. Trace the current consumer of `AnimatedCounter.tsx` and capture the existing case described above.
2. Expose final number as stable text and animate an aria-hidden duplicate only when motion allowed. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 011.  
**Regression risks** — Hidden initial states can persist after interruption or unmount.  
**Acceptance criteria and expected outcome** — Screen reader reads one final value and reduced motion shows it immediately.  
**Validation method** — Reduced-motion emulation and DevTools animation trace. Record the acceptance result against this step.

## Phase 14 — Microinteractions and interaction feedback

### STEP 066 — Confirm copy-link actions

**Phase** 14 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/app/payment/success/page.tsx`

**Current problem** — Success page includes share controls.  
**User impact** — Ambiguous feedback encourages repeated actions.  
**Target experience and detailed design specification** — Use clipboard only for an approved public URL stripped of personal references and handle rejection.

**Technical implementation plan**

1. Trace the current consumer of `page.tsx` and capture the existing case described above.
2. Use clipboard only for an approved public URL stripped of personal references and handle rejection. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — Optimistic feedback can report success before persistence.  
**Acceptance criteria and expected outcome** — Copy yields visible confirmation or selectable fallback and never shares session ID.  
**Validation method** — Playwright delayed, failed and repeated activation scenarios. Record the acceptance result against this step.

### STEP 067 — Show volunteer submission progress

**Phase** 14 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/volunteer/components/VolunteerPortal.tsx`

**Current problem** — Volunteer portal initiates event signup and later displays status.  
**User impact** — Ambiguous feedback encourages repeated actions.  
**Target experience and detailed design specification** — Show submitting on the chosen event, wait for server response and restore retry on failure.

**Technical implementation plan**

1. Trace the current consumer of `VolunteerPortal.tsx` and capture the existing case described above.
2. Show submitting on the chosen event, wait for server response and restore retry on failure. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — Optimistic feedback can report success before persistence.  
**Acceptance criteria and expected outcome** — Only the affected row changes and failure never labels the person enrolled.  
**Validation method** — Playwright delayed, failed and repeated activation scenarios. Record the acceptance result against this step.

### STEP 068 — Make row action menus predictable

**Phase** 14 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Entities/users/components/UsersTable.tsx`

**Current problem** — Staff tables include row-level option controls.  
**User impact** — Ambiguous feedback encourages repeated actions.  
**Target experience and detailed design specification** — Render only supported actions, name trigger with row identity and restore focus on close.

**Technical implementation plan**

1. Trace the current consumer of `UsersTable.tsx` and capture the existing case described above.
2. Render only supported actions, name trigger with row identity and restore focus on close. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — Optimistic feedback can report success before persistence.  
**Acceptance criteria and expected outcome** — Two rows with same display name can be distinguished and operated by keyboard.  
**Validation method** — Playwright delayed, failed and repeated activation scenarios. Record the acceptance result against this step.

### STEP 069 — Honor notification dismissal

**Phase** 14 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/ui/ExitIntentToast.tsx`

**Current problem** — Fixed donation invitation has a dialog role and high stacking order.  
**User impact** — Ambiguous feedback encourages repeated actions.  
**Target experience and detailed design specification** — Suppress on forms and payment, dismiss for session and avoid stealing focus.

**Technical implementation plan**

1. Trace the current consumer of `ExitIntentToast.tsx` and capture the existing case described above.
2. Suppress on forms and payment, dismiss for session and avoid stealing focus. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — Optimistic feedback can report success before persistence.  
**Acceptance criteria and expected outcome** — Exiting a field or cancelling an invitation never interrupts an active transaction.  
**Validation method** — Playwright delayed, failed and repeated activation scenarios. Record the acceptance result against this step.

### STEP 070 — Give destructive actions a specific subject

**Phase** 14 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/app/(admin)/admin/reports/components/DeleteModal.tsx`

**Current problem** — Report deletion has its own modal.  
**User impact** — Ambiguous feedback encourages repeated actions.  
**Target experience and detailed design specification** — Name report and year, describe consequence, put initial focus on cancel and wait for persistence.

**Technical implementation plan**

1. Trace the current consumer of `DeleteModal.tsx` and capture the existing case described above.
2. Name report and year, describe consequence, put initial focus on cancel and wait for persistence. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — Optimistic feedback can report success before persistence.  
**Acceptance criteria and expected outcome** — Escape preserves the record and a failed delete keeps actionable feedback.  
**Validation method** — Playwright delayed, failed and repeated activation scenarios. Record the acceptance result against this step.

## Phase 15 — Loading, empty, error and success states

### STEP 071 — Match skeletons to content

**Phase** 15 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/ui/SkeletonCard.tsx`

**Current problem** — Global, admin and portal loading boundaries differ.  
**User impact** — Users can mistake a transient failure for a final result.  
**Target experience and detailed design specification** — Reserve final title and list dimensions per shell and expose one busy region.

**Technical implementation plan**

1. Trace the current consumer of `SkeletonCard.tsx` and capture the existing case described above.
2. Reserve final title and list dimensions per shell and expose one busy region. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — Recovery must preserve drafts and avoid replaying writes.  
**Acceptance criteria and expected outcome** — Loading replacement adds less than 0.1 layout shift in a fixed fixture.  
**Validation method** — Injected loading, empty and failure fixtures. Record the acceptance result against this step.

### STEP 072 — Differentiate unavailable and empty data

**Phase** 15 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/admin/feedback/EmptyState.tsx`

**Current problem** — DataTable offers one default empty message.  
**User impact** — Users can mistake a transient failure for a final result.  
**Target experience and detailed design specification** — Pass distinct first-use, filtered-empty and retrieval-error states from list owner.

**Technical implementation plan**

1. Trace the current consumer of `EmptyState.tsx` and capture the existing case described above.
2. Pass distinct first-use, filtered-empty and retrieval-error states from list owner. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — Recovery must preserve drafts and avoid replaying writes.  
**Acceptance criteria and expected outcome** — Only filtered-empty offers reset and retrieval failure offers retry.  
**Validation method** — Injected loading, empty and failure fixtures. Record the acceptance result against this step.

### STEP 073 — Recover from route errors

**Phase** 15 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/app/(portal)/portal/error.tsx`

**Current problem** — Portal has an error boundary while admin lists rely on broader boundaries.  
**User impact** — Users can mistake a transient failure for a final result.  
**Target experience and detailed design specification** — Add a scoped staff recovery surface preserving shell and listing URL.

**Technical implementation plan**

1. Trace the current consumer of `error.tsx` and capture the existing case described above.
2. Add a scoped staff recovery surface preserving shell and listing URL. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — Recovery must preserve drafts and avoid replaying writes.  
**Acceptance criteria and expected outcome** — A forced fetch failure shows retry and leaves navigation operable.  
**Validation method** — Injected loading, empty and failure fixtures. Record the acceptance result against this step.

### STEP 074 — Describe actual payment state

**Phase** 15 · **Priority** P0 Critical · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/app/payment/success/page.tsx`

**Current problem** — Opening success without a reference produced Donation Received.  
**User impact** — Users can mistake a transient failure for a final result.  
**Target experience and detailed design specification** — Render neutral unknown, pending verification and verified paid states from authorized response.

**Technical implementation plan**

1. Trace the current consumer of `page.tsx` and capture the existing case described above.
2. Render neutral unknown, pending verification and verified paid states from authorized response. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — Recovery must preserve drafts and avoid replaying writes.  
**Acceptance criteria and expected outcome** — Missing reference never shows receipt or donor identity and pending never says paid.  
**Validation method** — Injected loading, empty and failure fixtures. Record the acceptance result against this step.

### STEP 075 — Make offline feedback actionable

**Phase** 15 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/ui/OfflineBanner.tsx`

**Current problem** — Offline indicator uses assertive live alert and pulsing dot.  
**User impact** — Users can mistake a transient failure for a final result.  
**Target experience and detailed design specification** — Explain which submission must wait, retain draft, announce reconnection once and require deliberate retry.

**Technical implementation plan**

1. Trace the current consumer of `OfflineBanner.tsx` and capture the existing case described above.
2. Explain which submission must wait, retain draft, announce reconnection once and require deliberate retry. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — Recovery must preserve drafts and avoid replaying writes.  
**Acceptance criteria and expected outcome** — Offline-to-online transition causes no automatic financial submission.  
**Validation method** — Injected loading, empty and failure fixtures. Record the acceptance result against this step.

## Phase 16 — Responsive and mobile-first experience

### STEP 076 — Fit global overlays to narrow screens

**Phase** 16 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/ui/CookieConsent.tsx`

**Current problem** — Fixed consent, exit prompt and offline UI can share viewport.  
**User impact** — A narrow viewport can conceal critical content or actions.  
**Target experience and detailed design specification** — Stack by importance with safe-area padding and let users reach footer and form submit.

**Technical implementation plan**

1. Trace the current consumer of `CookieConsent.tsx` and capture the existing case described above.
2. Stack by importance with safe-area padding and let users reach footer and form submit. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 026.  
**Regression risks** — A hidden secondary column or action can become inaccessible on mobile.  
**Acceptance criteria and expected outcome** — At 320px and 200% zoom all consent choices and submit remain reachable.  
**Validation method** — Viewport sweep and real touch-device check. Record the acceptance result against this step.

### STEP 077 — Adapt operational tables to touch

**Phase** 16 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Entities/bookings/components/BookingsTable.tsx`

**Current problem** — Booking rows combine identity, amount, status and actions.  
**User impact** — A narrow viewport can conceal critical content or actions.  
**Target experience and detailed design specification** — Show identity and status first and disclose secondary fields in a labeled details region.

**Technical implementation plan**

1. Trace the current consumer of `BookingsTable.tsx` and capture the existing case described above.
2. Show identity and status first and disclose secondary fields in a labeled details region. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 026.  
**Regression risks** — A hidden secondary column or action can become inaccessible on mobile.  
**Acceptance criteria and expected outcome** — Every desktop action and amount remains reachable at 375px without page scrolling sideways.  
**Validation method** — Viewport sweep and real touch-device check. Record the acceptance result against this step.

### STEP 078 — Design tablet navigation explicitly

**Phase** 16 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/admin/AdminSidebar.tsx`

**Current problem** — Staff sidebar shares viewport with dense tabular content.  
**User impact** — A narrow viewport can conceal critical content or actions.  
**Target experience and detailed design specification** — Use dismissible drawer when main content cannot fit, return focus on navigation.

**Technical implementation plan**

1. Trace the current consumer of `AdminSidebar.tsx` and capture the existing case described above.
2. Use dismissible drawer when main content cannot fit, return focus on navigation. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 026.  
**Regression risks** — A hidden secondary column or action can become inaccessible on mobile.  
**Acceptance criteria and expected outcome** — At 768 and 1024 both landscape and portrait support full queue workflow.  
**Validation method** — Viewport sweep and real touch-device check. Record the acceptance result against this step.

### STEP 079 — Contain long identities

**Phase** 16 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Entities/donations/components/DonorsTable.tsx`

**Current problem** — Donor records can contain long names and contact strings.  
**User impact** — A narrow viewport can conceal critical content or actions.  
**Target experience and detailed design specification** — Allow names to wrap, break long strings and keep action controls in their own track.

**Technical implementation plan**

1. Trace the current consumer of `DonorsTable.tsx` and capture the existing case described above.
2. Allow names to wrap, break long strings and keep action controls in their own track. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 026.  
**Regression risks** — A hidden secondary column or action can become inaccessible on mobile.  
**Acceptance criteria and expected outcome** — A 60-character surname and unbroken address stay inside row at 390.  
**Validation method** — Viewport sweep and real touch-device check. Record the acceptance result against this step.

### STEP 080 — Control wide-screen composition

**Phase** 16 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/homepage/HomeHero.tsx`

**Current problem** — Homepage title changes to multiple lines on large widths.  
**User impact** — A narrow viewport can conceal critical content or actions.  
**Target experience and detailed design specification** — Keep text and image aligned to capped 1280px grid and scale outer margins above cap.

**Technical implementation plan**

1. Trace the current consumer of `HomeHero.tsx` and capture the existing case described above.
2. Keep text and image aligned to capped 1280px grid and scale outer margins above cap. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 026.  
**Regression risks** — A hidden secondary column or action can become inaccessible on mobile.  
**Acceptance criteria and expected outcome** — At 1920 heading and CTA remain grouped and body line length stays within measure.  
**Validation method** — Viewport sweep and real touch-device check. Record the acceptance result against this step.

## Phase 17 — Accessibility and inclusive design

### STEP 081 — Provide landmark shortcuts

**Phase** 17 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/layout/Navbar.tsx`

**Current problem** — Public, admin and portal layouts expose different recurring navigation.  
**User impact** — A keyboard or assistive-technology user may be unable to finish independently.  
**Target experience and detailed design specification** — Place skip-to-content first and identify unique main and named navigation landmarks per shell.

**Technical implementation plan**

1. Trace the current consumer of `Navbar.tsx` and capture the existing case described above.
2. Place skip-to-content first and identify unique main and named navigation landmarks per shell. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — ARIA changes may duplicate announcements or hide meaningful children.  
**Acceptance criteria and expected outcome** — First Tab reaches skip and activation focuses current page content.  
**Validation method** — Keyboard and VoiceOver task execution. Record the acceptance result against this step.

### STEP 082 — Audit names for icon actions

**Phase** 17 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/admin/AdminHeader.tsx`

**Current problem** — Compact header controls use icon-driven presentation.  
**User impact** — A keyboard or assistive-technology user may be unable to finish independently.  
**Target experience and detailed design specification** — Give each button a stable accessible name and hide decorative glyphs from reading order.

**Technical implementation plan**

1. Trace the current consumer of `AdminHeader.tsx` and capture the existing case described above.
2. Give each button a stable accessible name and hide decorative glyphs from reading order. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — ARIA changes may duplicate announcements or hide meaningful children.  
**Acceptance criteria and expected outcome** — Role/name queries find exactly one intended button per header action.  
**Validation method** — Keyboard and VoiceOver task execution. Record the acceptance result against this step.

### STEP 083 — Make column chooser keyboard complete

**Phase** 17 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/ui/DataTable.tsx`

**Current problem** — Columns button opens absolute checkbox panel without expanded state in its markup.  
**User impact** — A keyboard or assistive-technology user may be unable to finish independently.  
**Target experience and detailed design specification** — Expose aria-expanded and controls, Escape dismissal and focus return; retain native checkbox behavior.

**Technical implementation plan**

1. Trace the current consumer of `DataTable.tsx` and capture the existing case described above.
2. Expose aria-expanded and controls, Escape dismissal and focus return; retain native checkbox behavior. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — ARIA changes may duplicate announcements or hide meaningful children.  
**Acceptance criteria and expected outcome** — Tab, Space and Escape change visibility without losing focus.  
**Validation method** — Keyboard and VoiceOver task execution. Record the acceptance result against this step.

### STEP 084 — Test document language switching

**Phase** 17 · **Priority** P1 High · **Effort** Large · **Scope** Module-specific  
**Affected locations** `src/app/layout.tsx`

**Current problem** — Root lang comes from locale while many headings are inline English.  
**User impact** — A keyboard or assistive-technology user may be unable to finish independently.  
**Target experience and detailed design specification** — Match document language to actual copy and mark Khmer passages locally pending full translation.

**Technical implementation plan**

1. Trace the current consumer of `layout.tsx` and capture the existing case described above.
2. Match document language to actual copy and mark Khmer passages locally pending full translation. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — ARIA changes may duplicate announcements or hide meaningful children.  
**Acceptance criteria and expected outcome** — VoiceOver switches pronunciation for bilingual sample and locale links resolve.  
**Validation method** — Keyboard and VoiceOver task execution. Record the acceptance result against this step.

### STEP 085 — Check accessible auth recovery

**Phase** 17 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Entities/auth/components/LoginForm.tsx`

**Current problem** — Forgot password destination is a bare hash.  
**User impact** — A keyboard or assistive-technology user may be unable to finish independently.  
**Target experience and detailed design specification** — Use an approved recovery entry or working support contact and provide neutral status for recovery.

**Technical implementation plan**

1. Trace the current consumer of `LoginForm.tsx` and capture the existing case described above.
2. Use an approved recovery entry or working support contact and provide neutral status for recovery. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 036.  
**Regression risks** — ARIA changes may duplicate announcements or hide meaningful children.  
**Acceptance criteria and expected outcome** — Keyboard user can leave login, request help and return without account enumeration.  
**Validation method** — Keyboard and VoiceOver task execution. Record the acceptance result against this step.

## Phase 18 — Performance and perceived responsiveness

### STEP 086 — Measure route-specific responsiveness

**Phase** 18 · **Priority** P1 High · **Effort** Large · **Scope** Module-specific  
**Affected locations** `src/features/Static/homepage/HomeHero.tsx`

**Current problem** — Single local first-paint samples cannot establish field vitals.  
**User impact** — Delayed visual or interaction feedback can cause abandonment.  
**Target experience and detailed design specification** — Instrument consent-compatible aggregate LCP, INP and CLS by public route class and device.

**Technical implementation plan**

1. Trace the current consumer of `HomeHero.tsx` and capture the existing case described above.
2. Instrument consent-compatible aggregate LCP, INP and CLS by public route class and device. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 002.  
**Regression risks** — Lazy rendering can defer the primary content or increase layout shift.  
**Acceptance criteria and expected outcome** — Report p75 and sample counts with separate lab fixtures when traffic is insufficient.  
**Validation method** — Cold and warm production-build performance traces. Record the acceptance result against this step.

### STEP 087 — Right-size hero photography

**Phase** 18 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Entities/donations/components/DonateHero.tsx`

**Current problem** — Large source images feed editorial heroes.  
**User impact** — Delayed visual or interaction feedback can cause abandonment.  
**Target experience and detailed design specification** — Inspect actual selected source and rendered size, set sizes for image slot and prioritize only LCP candidate.

**Technical implementation plan**

1. Trace the current consumer of `DonateHero.tsx` and capture the existing case described above.
2. Inspect actual selected source and rendered size, set sizes for image slot and prioritize only LCP candidate. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 002.  
**Regression risks** — Lazy rendering can defer the primary content or increase layout shift.  
**Acceptance criteria and expected outcome** — At 390 selected width is within 2x device-pixel requirement and LCP improves in repeated runs.  
**Validation method** — Cold and warm production-build performance traces. Record the acceptance result against this step.

### STEP 088 — Split chart and map work

**Phase** 18 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/impact/CambodiaImpactMap/CambodiaMapClient.tsx`

**Current problem** — Map, data panels and chart libraries serve specialist public sections.  
**User impact** — Delayed visual or interaction feedback can cause abandonment.  
**Target experience and detailed design specification** — Profile initial bundle; defer below-fold visualization while rendering textual summary and reserved footprint.

**Technical implementation plan**

1. Trace the current consumer of `CambodiaMapClient.tsx` and capture the existing case described above.
2. Profile initial bundle; defer below-fold visualization while rendering textual summary and reserved footprint. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 002.  
**Regression risks** — Lazy rendering can defer the primary content or increase layout shift.  
**Acceptance criteria and expected outcome** — Trace shows map JS off initial unrelated routes and no shift on activation.  
**Validation method** — Cold and warm production-build performance traces. Record the acceptance result against this step.

### STEP 089 — Reduce icon and font transfer

**Phase** 18 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/app/globals.css`

**Current problem** — Material Symbols and display/body families load alongside icon components.  
**User impact** — Delayed visual or interaction feedback can cause abandonment.  
**Target experience and detailed design specification** — Inventory glyphs and weights per shell and remove unused downloads after parity review.

**Technical implementation plan**

1. Trace the current consumer of `globals.css` and capture the existing case described above.
2. Inventory glyphs and weights per shell and remove unused downloads after parity review. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 002.  
**Regression risks** — Lazy rendering can defer the primary content or increase layout shift.  
**Acceptance criteria and expected outcome** — Cold waterfall shows fewer font bytes and slow fonts leave readable labels.  
**Validation method** — Cold and warm production-build performance traces. Record the acceptance result against this step.

### STEP 090 — Reduce table update cost

**Phase** 18 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/ui/DataTable.tsx`

**Current problem** — Column state changes recompute visible cells across the supplied rows.  
**User impact** — Delayed visual or interaction feedback can cause abandonment.  
**Target experience and detailed design specification** — Profile toggle, filtering and pagination with production-sized page fixtures before memoizing.

**Technical implementation plan**

1. Trace the current consumer of `DataTable.tsx` and capture the existing case described above.
2. Profile toggle, filtering and pagination with production-sized page fixtures before memoizing. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 002.  
**Regression risks** — Lazy rendering can defer the primary content or increase layout shift.  
**Acceptance criteria and expected outcome** — Repeated interactions stay within 200ms on agreed mobile CPU profile.  
**Validation method** — Cold and warm production-build performance traces. Record the acceptance result against this step.

## Phase 19 — Advanced usability and product refinement

### STEP 091 — Make return from login purposeful

**Phase** 19 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Entities/auth/components/LoginForm.tsx`

**Current problem** — Protected routes redirect to login on anonymous visit.  
**User impact** — Returning users need trustworthy shortcuts and clear operational boundaries.  
**Target experience and detailed design specification** — Explain intended destination, preserve approved same-site path and return only after authorization.

**Technical implementation plan**

1. Trace the current consumer of `LoginForm.tsx` and capture the existing case described above.
2. Explain intended destination, preserve approved same-site path and return only after authorization. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 003.  
**Regression risks** — Changes to capabilities or public projections require server-owner review.  
**Acceptance criteria and expected outcome** — Portal deep link resumes after sign-in and unauthorized user receives permitted destination.  
**Validation method** — Role-specific staging journey replay. Record the acceptance result against this step.

### STEP 092 — Keep financial claims traceable

**Phase** 19 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/impact/RadicalTransparency.tsx`

**Current problem** — Infographic constants flag financial figures for verification.  
**User impact** — Returning users need trustworthy shortcuts and clear operational boundaries.  
**Target experience and detailed design specification** — Attach source report and fiscal year to financial percentages; omit unsupported comparisons.

**Technical implementation plan**

1. Trace the current consumer of `RadicalTransparency.tsx` and capture the existing case described above.
2. Attach source report and fiscal year to financial percentages; omit unsupported comparisons. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 003.  
**Regression risks** — Changes to capabilities or public projections require server-owner review.  
**Acceptance criteria and expected outcome** — Every public allocation figure traces to a published source or is absent.  
**Validation method** — Role-specific staging journey replay. Record the acceptance result against this step.

### STEP 093 — Resolve unavailable curriculum resources

**Phase** 19 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Static/programs/components/DigitalInnovation.tsx`

**Current problem** — Program detail uses resource-style calls to action.  
**User impact** — Returning users need trustworthy shortcuts and clear operational boundaries.  
**Target experience and detailed design specification** — Replace bare hash with approved accessible document and show format, language and size.

**Technical implementation plan**

1. Trace the current consumer of `DigitalInnovation.tsx` and capture the existing case described above.
2. Replace bare hash with approved accessible document and show format, language and size. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 003.  
**Regression risks** — Changes to capabilities or public projections require server-owner review.  
**Acceptance criteria and expected outcome** — Each visible curriculum link opens its stated resource or is replaced with availability text.  
**Validation method** — Role-specific staging journey replay. Record the acceptance result against this step.

### STEP 094 — Keep member data exposure intentional

**Phase** 19 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/features/Entities/members/components/MemberProfile.tsx`

**Current problem** — Public details and staff records share identity concepts.  
**User impact** — Returning users need trustworthy shortcuts and clear operational boundaries.  
**Target experience and detailed design specification** — Define approved public fields and confirm absence of private contact details in public payload with data owner.

**Technical implementation plan**

1. Trace the current consumer of `MemberProfile.tsx` and capture the existing case described above.
2. Define approved public fields and confirm absence of private contact details in public payload with data owner. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 003.  
**Regression risks** — Changes to capabilities or public projections require server-owner review.  
**Acceptance criteria and expected outcome** — Anonymous fixture exposes only approved fields; server projection changes reviewed separately.  
**Validation method** — Role-specific staging journey replay. Record the acceptance result against this step.

### STEP 095 — Make staff permissions legible

**Phase** 19 · **Priority** P1 High · **Effort** Medium · **Scope** Module-specific  
**Affected locations** `src/shared/components/admin/layout/AdminPageHeader.tsx`

**Current problem** — Manager-accessible surfaces may contain admin-only mutations.  
**User impact** — Returning users need trustworthy shortcuts and clear operational boundaries.  
**Target experience and detailed design specification** — Derive controls from existing authorized capabilities and explain read-only state once near heading.

**Technical implementation plan**

1. Trace the current consumer of `AdminPageHeader.tsx` and capture the existing case described above.
2. Derive controls from existing authorized capabilities and explain read-only state once near heading. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 003.  
**Regression risks** — Changes to capabilities or public projections require server-owner review.  
**Acceptance criteria and expected outcome** — Manager fixture can read permitted records and cannot invoke a restricted mutation.  
**Validation method** — Role-specific staging journey replay. Record the acceptance result against this step.

## Phase 20 — Quality assurance, final polish and design governance

### STEP 096 — Create route-level visual baselines

**Phase** 20 · **Priority** P1 High · **Effort** Large · **Scope** Global  
**Affected locations** `src/features/Static/homepage/HomeHero.tsx`

**Current problem** — Existing Playwright suite samples only a few journeys.  
**User impact** — An untested regression can reach donors, applicants or staff.  
**Target experience and detailed design specification** — Capture deterministic public, portal and admin fixtures in three widths with animations settled.

**Technical implementation plan**

1. Trace the current consumer of `HomeHero.tsx` and capture the existing case described above.
2. Capture deterministic public, portal and admin fixtures in three widths with animations settled. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Unstable fixtures or real data can make regressions appear to pass.  
**Acceptance criteria and expected outcome** — Intentional screenshot changes require review and failed comparisons include route and viewport.  
**Validation method** — Release-candidate review with retained evidence. Record the acceptance result against this step.

### STEP 097 — Exercise high-risk workflows

**Phase** 20 · **Priority** P0 Critical · **Effort** Large · **Scope** Global  
**Affected locations** `src/features/Entities/donations/components/StripeEmbeddedCheckout.tsx`

**Current problem** — Payment completion depends on checkout, webhooks and record state.  
**User impact** — An untested regression can reach donors, applicants or staff.  
**Target experience and detailed design specification** — Run test-mode paid, declined, abandoned and delayed cases and inspect status after reload.

**Technical implementation plan**

1. Trace the current consumer of `StripeEmbeddedCheckout.tsx` and capture the existing case described above.
2. Run test-mode paid, declined, abandoned and delayed cases and inspect status after reload. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Unstable fixtures or real data can make regressions appear to pass.  
**Acceptance criteria and expected outcome** — All four reconcile to fixture state and no independently unverified success is shown.  
**Validation method** — Release-candidate review with retained evidence. Record the acceptance result against this step.

### STEP 098 — Run assistive-technology acceptance

**Phase** 20 · **Priority** P1 High · **Effort** Large · **Scope** Global  
**Affected locations** `src/shared/components/admin/feedback/ConfirmationDialog.tsx`

**Current problem** — Source controls include modals, tables, graphs and public forms.  
**User impact** — An untested regression can reach donors, applicants or staff.  
**Target experience and detailed design specification** — Test VoiceOver/Safari and keyboard Chrome with task scripts for giving, reading and staff triage.

**Technical implementation plan**

1. Trace the current consumer of `ConfirmationDialog.tsx` and capture the existing case described above.
2. Test VoiceOver/Safari and keyboard Chrome with task scripts for giving, reading and staff triage. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Unstable fixtures or real data can make regressions appear to pass.  
**Acceptance criteria and expected outcome** — Participants complete each task with no inaccessible control or lost focus.  
**Validation method** — Release-candidate review with retained evidence. Record the acceptance result against this step.

### STEP 099 — Review design drift per release

**Phase** 20 · **Priority** P1 High · **Effort** Medium · **Scope** Global  
**Affected locations** `src/app/globals.css`

**Current problem** — Two container implementations and overlapping field patterns exist.  
**User impact** — An untested regression can reach donors, applicants or staff.  
**Target experience and detailed design specification** — Assign token and shared primitive owners and review new variants against live consumers.

**Technical implementation plan**

1. Trace the current consumer of `globals.css` and capture the existing case described above.
2. Assign token and shared primitive owners and review new variants against live consumers. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Unstable fixtures or real data can make regressions appear to pass.  
**Acceptance criteria and expected outcome** — Each new variant has a named use case, interaction examples and owner sign-off.  
**Validation method** — Release-candidate review with retained evidence. Record the acceptance result against this step.

### STEP 100 — Release by verified journey

**Phase** 20 · **Priority** P1 High · **Effort** Large · **Scope** Global  
**Affected locations** `src/features/Static/dashboard/components/UserDashboard.tsx`

**Current problem** — Public, payment and protected flows have different verification requirements.  
**User impact** — An untested regression can reach donors, applicants or staff.  
**Target experience and detailed design specification** — Stage each shell with real role fixtures and approved content; retain previous deploy and compare completion measures.

**Technical implementation plan**

1. Trace the current consumer of `UserDashboard.tsx` and capture the existing case described above.
2. Stage each shell with real role fixtures and approved content; retain previous deploy and compare completion measures. Keep the existing route and action contracts unless the stated dependency needs a separately reviewed change.
3. Exercise the acceptance case in its normal entry point and compare the result with the original capture.

**Dependencies** — Step 001.  
**Regression risks** — Unstable fixtures or real data can make regressions appear to pass.  
**Acceptance criteria and expected outcome** — All scorecard gates have evidence, owner and release decision and critical failures block rollout.  
**Validation method** — Release-candidate review with retained evidence. Record the acceptance result against this step.

## Cross-application consistency and interaction coverage

| Contract | Public | Giving and booking | Member portal | Staff |
|---|---|---|---|---|
| Primary action | Discover a program | Continue current transaction | Resolve pending item | Act on authorized record |
| Context | Editorial breadcrumb | Current step and total | Current section | Queue, filters and page |
| Density | Wide narrative sections | Single readable form column | Summaries then history | Compact rows, expanded detail |
| Confirmation | Inline submission result | Authoritative payment state | Updated history | Updated row and preserved query |

| Component | Required state behavior | Verification |
|---|---|---|
| Links and buttons | Default, hover, active, focus-visible and pressed differ; disabled action cannot fire | Pointer, keyboard, touch and forced colors |
| Inputs | Default, focus, read-only, invalid, disabled, submitting; persistent labels and field errors | Autofill, blur, invalid submit, slow retry |
| Dialogs and drawers | Open, cancel, pending, failed and closed; return focus to trigger | Escape, background inertness and failed save |
| Lists and charts | Loading, populated, selected, first-use empty, filtered empty, unavailable | Slow requests, zero values, no matches, server error |
| Financial actions | Pending, offline, verified success, warning, failure, restricted | Test mode and authorized synthetic records |
| Notifications | Announce once, persist actionable errors, dismiss nonessential messages | Screen reader, repeat visit and reconnect |

## Responsive, motion and accessibility strategy

At 320, 375 and 390px prioritize one content column, safe-area insets and inline form recovery. At 768 and 1024px compare tablet drawer and two-column layouts by remaining content width. At 1280, 1440 and 1920px cap narrative measure separately from media and tables. Test 200% text and 400% page zoom. Include about alongside the chart pages in steps 026–029. Home had zero document overflow at all eight widths in the sample.

Use 100ms for press feedback, 180ms for menus and drawers and 260ms for editorial entrances. Prefer opacity and transform, ease out on entry and ease in on exit. Do not delay focus for animation. Reduce motion removes scrolling interpolation, stagger, parallax and counting. Preserve final content and instant feedback. Avoid route-wide shared-element transitions until a task test demonstrates a navigation benefit.

Target WCAG 2.2 AA. Verify normal text at 4.5:1, large text and meaningful non-text UI at 3:1, visible unobscured focus, semantic labels, ordered headings, landmarks and status announcements. Use 44px touch targets as a design target. Test actual keyboard tasks and screen readers alongside automated checks.

## Performance, dependency and regression strategy

Collect route-specific field p75 LCP ≤2500ms, INP ≤200ms and CLS ≤0.1. Compare repeatable lab traces on the same device/network before accepting an optimization. Capture transferred bytes, LCP element and longest interaction task. Protect CSP, SSR session handling, private routes and payment ownership. Backend dependencies for safe payment-state display, consent behavior, report publication, capability checks and authoritative metrics require contract-owner verification. A UI change alone cannot make an unverified transaction payable or a restricted record public.

```mermaid
flowchart LR
  Audit --> Foundations
  Foundations --> Primitives
  Primitives --> Journeys
  Journeys --> States
  States --> Devices
  Devices --> Acceptance
```

## Ten implementation batches

Sequence describes primary ownership. Pull forward critical receipt and payment availability fixes when their verified server contracts exist. Each batch ends in a reviewable increment.

| Batch and steps | Objective and modules | Prerequisite | Complexity | Expected outcome and completion checklist | Testing and regression risk |
|---|---|---|---|---|---|
| 1 · 001–010 | Product experience audit and UX strategy and visual identity and creative direction across Navbar and related consumers | Source and local build | High | □ Fulfil steps 001–010 □ Retain evidence for each acceptance case □ Review outcome: Each displayed quote has approved attribution or an explicit consented anonymous credit | Moderated task walkthrough. Task fixtures can accidentally perform real mutations; use synthetic test accounts and test mode. |
| 2 · 011–020 | Design system and design tokens and typography and readability across globals.css and related consumers | Accepted batch 1 | Medium | □ Fulfil steps 011–020 □ Retain evidence for each acceptance case □ Review outcome: At text-only zoom every filter still has a readable name | Computed-style inspection and primitive fixture comparison. Changing shared defaults can alter unrelated consumers; compare every active variant. |
| 3 · 021–030 | Color, contrast, depth and visual hierarchy and layout, spacing, alignment and composition across globals.css and related consumers | Accepted batch 2 | Medium | □ Fulfil steps 021–030 □ Retain evidence for each acceptance case □ Review outcome: At 320px actions wrap below title and never cover a filter | Contrast calculation, forced-colors and grayscale inspection. Changing one foreground can break contrast on an inverse background. |
| 4 · 031–040 | Information architecture and navigation and shared component library and consistency across Navbar and related consumers | Accepted batch 3 | Medium | □ Fulfil steps 031–040 □ Retain evidence for each acceptance case □ Review outcome: A zero, unknown value and real total render distinctly in both shells | Keyboard and browser-history walkthrough. Changing links can discard query parameters or circumvent normal return behavior. |
| 5 · 041–050 | Page-level and module-level experience and forms, input controls and validation across ProgramCards and related consumers | Accepted batch 4 | High | □ Fulfil steps 041–050 □ Retain evidence for each acceptance case □ Review outcome: Unsupported file leaves title and year intact with a specific correction | Staging journey walkthrough with representative records. UI promises must match the current server lifecycle and published resources. |
| 6 · 051–060 | Data tables, dashboards and visualization and graphics, iconography and illustrations across DataTable and related consumers | Accepted batch 5 | Medium | □ Fulfil steps 051–060 □ Retain evidence for each acceptance case □ Review outcome: Reporting relationships remain understandable with styling disabled | Seeded list and chart fixture comparison. Filtering and totals must use the same dataset and period as the underlying query. |
| 7 · 061–070 | Animation, motion and transitions and microinteractions and interaction feedback across PageTransition and related consumers | Accepted batch 6 | Medium | □ Fulfil steps 061–070 □ Retain evidence for each acceptance case □ Review outcome: Escape preserves the record and a failed delete keeps actionable feedback | Reduced-motion emulation and DevTools animation trace. Hidden initial states can persist after interruption or unmount. |
| 8 · 071–080 | Loading, empty, error and success states and responsive and mobile-first experience across SkeletonCard and related consumers | Accepted batch 7 | High | □ Fulfil steps 071–080 □ Retain evidence for each acceptance case □ Review outcome: At 1920 heading and CTA remain grouped and body line length stays within measure | Injected loading, empty and failure fixtures. Recovery must preserve drafts and avoid replaying writes. |
| 9 · 081–090 | Accessibility and inclusive design and performance and perceived responsiveness across Navbar and related consumers | Accepted batch 8 | High | □ Fulfil steps 081–090 □ Retain evidence for each acceptance case □ Review outcome: Repeated interactions stay within 200ms on agreed mobile CPU profile | Keyboard and VoiceOver task execution. ARIA changes may duplicate announcements or hide meaningful children. |
| 10 · 091–100 | Advanced usability and product refinement and quality assurance, final polish and design governance across LoginForm and related consumers | Accepted batch 9 | High | □ Fulfil steps 091–100 □ Retain evidence for each acceptance case □ Review outcome: All scorecard gates have evidence, owner and release decision and critical failures block rollout | Role-specific staging journey replay. Changes to capabilities or public projections require server-owner review. |

## Final quality scorecard

Use five equally weighted checks per dimension: shared specification exists, representative public case passes, operational/transactional case passes where relevant, narrow/keyboard case passes, and repeatable regression evidence exists. Award 20 per verified check. The initial figures below are conservative evidence floors for inspected design structures, not population-level usability ratings. An unverified dimension requires measurement before grading. Target 100 denotes all five checks passing.

| Dimension | Current estimate | Basis | Target | Steps | Verification |
|---|---|---|---:|---|---|
| Visual identity | 20 | The homepage leads with a broad leadership promise | 100 | 006 | Editorial review and mobile screenshot comparison |
| Design consistency | 20 | Material-style semantic aliases coexist with local utility classes | 100 | 011 | Computed-style inspection and primitive fixture comparison |
| Typography | 20 | Extracted mobile donor heading reads TheirPotential.YourCatalyst. | 100 | 016 | Text zoom and accessibility-tree inspection |
| Color system | 20 | White on secondary #e08c00 is a defined color pair | 100 | 021 | Contrast calculation, forced-colors and grayscale inspection |
| Visual hierarchy | Unverified | Tables and overlays both use shadows | 100 | 024 | Contrast calculation, forced-colors and grayscale inspection |
| Layout and spacing | 20 | Two SectionContainer implementations exist alongside page-local layouts | 100 | 026 | Playwright bounding-box and screenshot comparison |
| Navigation | Unverified | Program, organization and participation routes branch several levels deep | 100 | 031 | Keyboard and browser-history walkthrough |
| Usability | Unverified | Review sits between identity capture and payment selection | 100 | 003 | Moderated task walkthrough |
| Component quality | 20 | Shared primitive coexists with native page-specific button styling | 100 | 036 | Component interaction test and keyboard walkthrough |
| Graphics and illustrations | Unverified | Material Symbols ligatures appear alongside Lucide dependency | 100 | 056 | Browser image failure and keyboard checks |
| Motion and animation | 20 | Page transitions and button press effects have independent durations | 100 | 061 | Reduced-motion emulation and DevTools animation trace |
| Microinteractions | Unverified | Success page includes share controls | 100 | 066 | Playwright delayed, failed and repeated activation scenarios |
| Interaction feedback | Unverified | Global, admin and portal loading boundaries differ | 100 | 071 | Injected loading, empty and failure fixtures |
| Responsive design | 20 | Fixed consent, exit prompt and offline UI can share viewport | 100 | 076 | Viewport sweep and real touch-device check |
| Accessibility | Unverified | Public, admin and portal layouts expose different recurring navigation | 100 | 081 | Keyboard and VoiceOver task execution |
| Performance | Unverified | Single local first-paint samples cannot establish field vitals | 100 | 086 | Cold and warm production-build performance traces |
| Workflow efficiency | Unverified | Protected routes redirect to login on anonymous visit | 100 | 091 | Role-specific staging journey replay |
| Error recovery | Unverified | Opening success without a reference produced Donation Received | 100 | 074 | Injected loading, empty and failure fixtures |
| Visual polish | Unverified | Existing Playwright suite samples only a few journeys | 100 | 096 | Release-candidate review with retained evidence |
| Overall product maturity | Unverified | Public, payment and protected flows have different verification requirements | 100 | 100 | Release-candidate review with retained evidence |

## Definition of done

- [ ] All 100 acceptance cases have an owner, reproducible result and reviewed evidence.
- [ ] Every inventory route has a verified happy path or intentional redirect, plus applicable invalid, unavailable and permission states.
- [ ] Staff and member tasks pass with real role boundaries in staging. Test-mode payments agree with persisted outcomes after retries and reload.
- [ ] Approved content, translations, photography and financial claims have source and publication approval.
- [ ] Visual reviews cover the eight specified widths. Critical tasks pass keyboard, screen-reader and reduced-motion checks.
- [ ] Measured performance and interaction budgets pass, or release owners record the observed shortfall and defer the affected rollout.
- [ ] Scorecard values are updated from test evidence. Critical trust, access or data-integrity failures block release.
