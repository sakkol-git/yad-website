# UI/UX roadmap implementation status

[Master plan](../UI-UX-MASTER-IMPROVEMENT-PLAN.md)

Delivered means implementation exists. Partial means the listed work remains. Pending integration refers to changes in a separate workstream that need joint verification. A local result does not constitute staging, live payment or moderated user acceptance.

| Step | Scope | Status | Evidence or remaining acceptance |
|---|---|---|---|
| 001 | Map entry and exit points | Partial | Public route inventory and anonymous routes recorded. Map protected entry and exit paths with role fixtures. |
| 002 | Baseline the first visit | Partial | Recorded controlled cold/warm samples and the donation LCP element before and after changes. Moderated first-visit timing remains pending. |
| 003 | Observe donation abandonment | Pending | Recruit five first-time donors for moderated checkout sessions and measure backtracking and comprehension. |
| 004 | Map staff tasks by permission | Pending | Run the triage and edit tasks with manager and admin staging fixtures. |
| 005 | Prioritize trust failures | Pending integration | Concurrent payment branch gates local methods by configuration. Verify operator-approved instructions and both direct-entry routes in staging. |
| 006 | Anchor the homepage in community work | Partial | Added a programs link and retained existing imagery. Approved caption, location and photograph credit pending. |
| 007 | Unify the organization signature | Pending | Approve the organization name in English and Khmer and apply it consistently to receipts and navigation. |
| 008 | Use plain-language campaign headings | Delivered | Get Involved uses a task-focused heading and links to action pathways. Browser checked. |
| 009 | Art-direct partner recognition | Delivered | Partner marks use equal-height neutral tiles and visible names. |
| 010 | Distinguish testimony from claims | Pending | Confirm quote publication permissions, credit and program context. |
| 011 | Inventory token consumers | Partial | Master plan inventories current colors and styles. Finish computed-style snapshots for shared primitive variants. |
| 012 | Define control geometry | Delivered | Shared buttons and form controls use the control radius token. |
| 013 | Separate density from typography | Partial | Shared results table has comfortable and compact densities. Users uses compact spacing on larger screens. Staff fixture comparison pending. |
| 014 | Tokenize contextual surfaces | Partial | Existing surface roles and rules documented. Audit active panel and overlay consumers. |
| 015 | Govern theme support | Partial | Chromium forced-colors mode confirms the first keyboard focus has a visible 2px outline. Selected controls still need fixture review. |
| 016 | Restore heading word boundaries | Delivered | Reveal headings render intact accessible text. Browser checked. |
| 017 | Separate reading and display measures | Partial | Member biographies and program introductions use 68ch. Audit other long-form templates. |
| 018 | Support Khmer text shaping | Pending | Existing Khmer font used in member bios. Native reviewer and 200% glyph inspection pending. |
| 019 | Align monetary figures | Partial | Member dashboard and donation details format USD consistently. Align payment summary and other histories after the parallel payment changes are integrated. |
| 020 | Make labels legible in dense views | Delivered | Shared search has a persistent visible label. |
| 021 | Correct amber text contrast | Delivered | Changed amber foreground to dark ink. Check other amber text uses separately. |
| 022 | Encode status beyond hue | Partial | Booking and map controls retain text or pressed state. Audit canonical statuses across admin and portal. |
| 023 | Separate focus from selection | Partial | Added forced-colors button focus treatment. Verify default contrast on inverse backgrounds. |
| 024 | Reserve depth for overlays | Partial | Shared dialogs use one overlay and remain scrollable in short viewports. Remaining custom overlays need review. |
| 025 | Make chart series distinguishable | Pending | Financial series withheld pending approved data. Validate series patterns and legends when cleared. |
| 026 | Align public page gutters | Partial | Program detail pages share SectionContainer and the fluid gutter. Review remaining public templates. |
| 027 | Set a reading rhythm | Delivered | All three program detail pages share type, reading width and gutters. Chromium coverage includes 390px, 768px and 1440px. |
| 028 | Keep financial charts in their grid | Partial | Financial page fits 390px after withholding unsupported charts. Recheck actual charts after verified data returns. |
| 029 | Constrain the impact canvas | Delivered | Screen-reader tables contained without removing their semantics. Impact fits 390px in Chromium. |
| 030 | Organize administrative page headers | Partial | Admin heading actions can wrap and main landmark is unique. Review counts and primary actions across queues. |
| 031 | Reorganize public wayfinding | Partial | Participation navigation exposes distinct destinations. Collapsed mobile links stay outside keyboard navigation, and Escape returns focus to the menu trigger. Review other groups with users. |
| 032 | Preserve list context on profile return | Partial | Resident, alumni and governance return to their parent routes. Query restoration is unverified. |
| 033 | Expose current portal destination | Delivered | Portal nav exposes active destination on mobile and desktop. Authenticated walkthrough pending. |
| 034 | Show progress through checkout | Partial | Live progress and amount prefill remain in the focused checkout shell, with direct links to donation information and support. Draft restoration on Back remains. |
| 035 | Keep footer links actionable | Partial | Footer contact and annual report destinations corrected. External resources and archived files still need a link review. |
| 036 | Unify button semantics | Partial | Reused native links for report downloads and homestay entry. Audit existing button wrappers. |
| 037 | Share authentication field presentation | Pending | Login and registration have concurrent changes. Shared field styling and password-manager checks remain. |
| 038 | Standardize modal dismissal | Partial | Member, report, event and user confirmations share Radix dismissal. Destructive dialogs focus Cancel and restore the opener if it still exists. Authenticated browser checks pending. |
| 039 | Make pagination preserve filters | Delivered | DataTable page links carry current query parameters. Protected list walkthrough pending. |
| 040 | Make summary metrics reusable | Partial | Summary action affordance and numeric staff formatting updated. Unify unknown-value and zero examples. |
| 041 | Differentiate program options | Partial | Program cards use program-specific link labels and existing descriptions. Approved descriptions of eligible participants remain pending. |
| 042 | Keep reports discoverable | Partial | Both report destinations distinguish missing files from published PDF links. Verify with a staged PDF. |
| 043 | Clarify homestay booking boundaries | Delivered | Replaced nonprocessing card form with availability inquiry. Browser checked. |
| 044 | Give returning members a next action | Partial | Upcoming stay link appears when a booking is present. Verify with first-time and returning fixtures. |
| 045 | Align staff triage screens | Pending | Compare applications, inquiries and volunteers using staff fixtures before aligning their triage actions. |
| 046 | Explain payable amount boundaries | Delivered | USD minimum and maximum displayed and tested against native validation. |
| 047 | Focus the first invalid field | Delivered | Contact displays linked validation errors, moves focus to the first invalid input and retains valid values. |
| 048 | Preserve application drafts safely | Partial | Failed submissions preserve input, duplicate dispatch is guarded and browser unload warns for dirty applications. In-app route retention remains. |
| 049 | Prevent accidental duplicate signup | Delivered | Newsletter uses in-flight guard and accessible final status. Real subscription tests pending. |
| 050 | Validate report uploads in context | Delivered | Upload shows PDF limit and linked file error. Failed request keeps selections. |
| 051 | Protect table identity columns | Delivered | First table column stays visible. Check identity-column order with authenticated fixtures. |
| 052 | Make filter state explicit | Partial | Members exposes applied search and a clear action that resets pagination. Booking status chips and multi-filter clearing are still open. |
| 053 | Define dashboard metric periods | Pending | Dashboard analytics is under concurrent work. Verify period and timezone against the underlying query. |
| 054 | Provide chart data alternatives | Partial | Accessible tables preserved in wrappers. Financial chart data awaits approval and visible alternatives. |
| 055 | Explain impact estimates | Delivered | Removed unsupported amount-to-outcome calculator from donation and impact pages. Approved cost inputs pending. |
| 056 | Normalize action icons | Partial | Shared table controls and member row actions use bundled SVGs with accessible names. Audit remaining icon-only actions. |
| 057 | Repair missing event imagery | Delivered | Event cards have bundled image and broken-image fallback. |
| 058 | Credit community photography | Partial | Portrait failures show initials. Approved image credits and focal crops pending. |
| 059 | Make geographic data navigable | Delivered | Native location picker and province cards share selection and expose pressed state. |
| 060 | Make organizational relationships readable | Delivered | Governance displays a semantic hierarchy with visible profile content. VoiceOver and populated staging fixture review pending. |
| 061 | Define motion timing tiers | Delivered | Button feedback uses 100ms, shared overlay 180ms and page entrance 260ms. Reduced-motion CSS bypasses control and dialog transitions. |
| 062 | Keep reveal content readable on failure | Delivered | Removed hidden server render styles from reveal, stagger, text and image components. |
| 063 | Respect native scrolling preferences | Partial | Lenis bypasses reduced motion and touch without remounting page content. Public skip focus passed in Chromium. Run modal scroll checks. |
| 064 | Bound sequential entrances | Delivered | Stagger is capped at 240 ms and server-rendered cards stay visible. |
| 065 | Make animated counters truthful | Delivered | Counters render final accessible text while animating a decorative copy. |
| 066 | Confirm copy-link actions | Delivered | Verified donation receipt provides copy feedback and a public URL fallback. |
| 067 | Show volunteer submission progress | Pending | Volunteer interactions have concurrent edits. Test row-specific busy state and retry with staging fixtures. |
| 068 | Make row action menus predictable | Partial | Removed inactive booking row menu. Audit meaningful actions on other tables. |
| 069 | Honor notification dismissal | Delivered | Exit invitation is scoped to home and programs. Existing session dismissal retained. |
| 070 | Give destructive actions a specific subject | Delivered | Report and member deletion name the affected item. Destructive confirmation starts on Cancel. Destructive mutation testing is pending. |
| 071 | Match skeletons to content | Partial | Staff skeleton marks its busy region. Compare shell layout shifts during loading. |
| 072 | Differentiate unavailable and empty data | Partial | Annual reports, financials and members distinguish unavailable data from empty results. Members also distinguishes a search without matches. Extend to remaining staff lists. |
| 073 | Recover from route errors | Delivered | Admin route error boundary offers retry inside the staff shell. |
| 074 | Describe actual payment state | Partial | Unknown receipts show neutral copy in browser. Verify paid and delayed states on integrated staging. |
| 075 | Make offline feedback actionable | Delivered | Offline status clears on reconnect and typed contact values persist in Chromium. No contact submission was sent. |
| 076 | Fit global overlays to narrow screens | Partial | The compact consent banner renders with initial HTML and honors saved choices on subsequent requests. Offline coexistence passed at 320px by 640px. Zoom and overlay review remain. |
| 077 | Adapt operational tables to touch | Partial | Tabular results have a keyboard-scrollable named region and a larger columns control. Touch detail disclosure and populated fixtures remain. |
| 078 | Design tablet navigation explicitly | Partial | Staff drawer traps focus, supports Escape, returns focus to its trigger and restores desktop navigation on resize. Authenticated tablet tests are pending. |
| 079 | Contain long identities | Partial | First data column wraps long identifiers. Verify with populated donor, user and booking fixtures. |
| 080 | Control wide-screen composition | Partial | Chromium confirms the homepage wraps to its 1280px content cap at 1920px with no horizontal overflow. Other long-form templates remain under review. |
| 081 | Provide landmark shortcuts | Partial | Global skip link focuses visible content during hydration. Public keyboard automation verifies its destination. Verify remaining shells. |
| 082 | Audit names for icon actions | Partial | Staff header, member edit/delete buttons and shared table controls expose names separately from their icons. Audit other admin actions. |
| 083 | Make column chooser keyboard complete | Delivered | Columns chooser has expanded state, Escape dismissal and trigger focus restoration. |
| 084 | Test document language switching | Partial | Mixed-language biography marks real content language. Native VoiceOver verification pending. |
| 085 | Check accessible auth recovery | Pending | Provide an approved recovery route or support copy, then test keyboard recovery. |
| 086 | Measure route-specific responsiveness | Pending | Local mobile lab medians and the donation LCP element are recorded. Field p75, INP and consent-compatible instrumentation remain pending. |
| 087 | Right-size hero photography | Delivered | Donation hero source reduced to 161 KB and uses slot-aware sizes. Repeat LCP comparison before scoring. |
| 088 | Split chart and map work | Partial | Impact map already has a deferred client bundle. Financial chart optimization awaits approved inputs and bundle traces. |
| 089 | Reduce icon and font transfer | Partial | Shared table glyphs now use bundled SVGs. Measure font transfer and inventory other icon consumers. |
| 090 | Reduce table update cost | Pending | Profile representative staff tables and compare toggle/filter traces using synthetic records. |
| 091 | Make return from login purposeful | Pending integration | Local auth changes preserve safe redirect paths. Verify portal deep links and permitted destinations with staging roles. |
| 092 | Keep financial claims traceable | Partial | Withheld unsupported figures from financials, the donor calculator and donation details. Donation details links to financial reports. Approved allocations and registration details remain pending. |
| 093 | Resolve unavailable curriculum resources | Delivered | Replaced inactive curriculum CTA with availability text. Approved document pending. |
| 094 | Keep member data exposure intentional | Pending integration | Concurrent data projection changes require anonymous and staff staging verification. |
| 095 | Make staff permissions legible | Partial | Staff shell displays the role supplied by the existing authorized layout. Verify each restricted action affordance on staging. |
| 096 | Create route-level visual baselines | Partial | Original public screenshots exist and public browser checks added. Signed-in and repeatable screenshot baselines pending. |
| 097 | Exercise high-risk workflows | Partial | Unknown receipt covered by browser. Test-mode approved, declined, abandoned and delayed payment fixtures pending. |
| 098 | Run assistive-technology acceptance | Pending | VoiceOver and keyboard moderated task runs pending. |
| 099 | Review design drift per release | Partial | Proposed review responsibilities and evidence are documented. Named owners, design review and sign-off remain pending. |
| 100 | Release by verified journey | Pending | Release decision is pending. The release review lists the evidence to retain for access, payment, content, accessibility and completion gates. |

## Local batch record

| Batch | Steps | Local implementation evidence |
|---|---|---|
| 1 | 001–010 | `de0625f` updates participation, program discovery and partner recognition. Research and content approvals remain pending. |
| 2 | 011–020 | `64d3685`, `f6495e9` and `82f45e6` cover control geometry, heading text, search and biography language. |
| 3 | 021–030 | `b3ad1b5`, `55cd761` and `7158f24` cover amber contrast, staff layout and infographic overflow. |
| 4 | 031–040 | `335742b`, `e424e5b`, `cbdf44c` and `40590a8` cover destinations, profile returns, checkout progress and summaries. |
| 5 | 041–050 | `5b78e9e`, `c7ea4b9`, `82f45e6`, `f498957` and `144f4f6` cover inquiry, donation bounds, form recovery and report upload. |
| 6 | 051–060 | `bc4defe`, `2c645df`, `e3e5b02` and `4278082` cover table identity, image fallbacks, province selection and unsupported estimates. |
| 7 | 061–070 | `c0140c5`, `5cd517d`, `d77dfc5`, `0917f5d` and `f498957` cover motion, counters, receipt sharing, invitation scope and report confirmation. |
| 8 | 071–080 | `3199d73`, `0917f5d`, `d77dfc5`, `7158f24` and `db4d8c3` cover loading and recovery, mobile overflow and booking affordances. |
| 9 | 081–090 | `224f670`, `5cd517d`, `82f45e6`, `11eb53a` and `c069f87` cover landmarks, keyboard selection, language, image size and table icons. |
| 10 | 091–100 | `4278082` handles report copy and unavailable curriculum. Public journey regression cases and this record support acceptance. Authenticated, payment and participant checks remain pending. |

## Latest integrated verification

- TypeScript and the webpack production build passed with the current working tree, including the local partner, member and event caller adjustments required by the concurrent service refactor. Those adjustments remain in the working tree for integration with that refactor.
- All 29 Vitest tests and all 17 Chromium tests passed. Browser coverage includes footer contact navigation, public skip focus, the 320px homepage and homestay checks, and all three program detail layouts at 390px, 768px and 1440px.
- The database configured for the local build reports that the `public_donors` view is absent. The build completes, but donor data acceptance is pending schema verification.
- The release gate still requires approved content, signed-in fixtures, test-mode settlement, moderated user feedback and VoiceOver checks.

## Latest batch commits

| Batch | Scope | Local commits |
|---|---|---|
| 3 | Program reading width and shared gutters | `fb716c5` |
| 4 | Program discovery, participation navigation and footer links | `7d2d239`, `7cec6fb` |
| 5 | Report availability and interruption recovery for applications | `83e2bf3`, `a7888c6` |
| 6 | Semantic governance hierarchy | `f42db3c` |
| 7 and 9 | Scrolling preferences and keyboard focus during hydration | `7146d84` |
| 10 | Browser navigation tests and roadmap verification | This commit |

## Follow-up batch commits

| Roadmap area | Local commits | Validation |
|---|---|---|
| Shared controls and motion | `e49e5b6` | Scoped ESLint, unit suite and integrated build |
| Data tables and staff navigation | `342cebc`, `04c4b31` | Scoped ESLint, unit suite, typecheck and anonymous admin redirect. Populated staff fixtures remain pending. |
| Form validation and offline recovery | `7c236b4` | Chromium verifies error focus, retained contact input and the narrow offline/consent layout. |
| Staff search and confirmations | `7f2218b` | Scoped ESLint, unit suite and integrated typecheck. Signed-in mutation and fixture checks remain pending. |
| Skip navigation | `93231c3` | Chromium verifies keyboard activation focuses the visible content. |
| Donation details and browser regressions | `a6e2661` | Chromium verifies the USD total, report link, forced-colors focus and wide viewport content cap. |

The integrated working tree passed TypeScript, the webpack build, 29 Vitest tests and 22 Chromium tests in this round. The build still reports that the configured database lacks the `public_donors` view. The table, drawer and member confirmation changes require role fixtures for end-to-end acceptance.

## Mobile lab baseline

Measured the local production build before the donation copy revision. Chromium used a 390 × 844 viewport, reduced motion, 100ms simulated latency, 200,000 B/s download and 93,000 B/s upload. Each route had three fresh contexts and one repeat navigation per context. Observations capture LCP and cumulative layout shifts through 1.2 seconds after the load event.

| Route | Cold LCP median | Warm LCP median | Highest observed CLS | Horizontal overflow |
|---|---:|---:|---:|---:|
| Home | 1,984ms | 384ms | 0.00032 | 0px |
| Donation details | 5,756ms | 216ms | 0.00032 | 0px |
| Impact | 1,568ms | 308ms | 0.00032 | 0px |

This older run identified a cold LCP problem on donation details. The follow-up below isolates the donation route.

## Donation LCP follow-up

Repeated the mobile lab profile above on `/donate/flow` for three new browser contexts per version. All requests were anonymous, with an empty consent store on the initial request. The LCP element was the consent message in each cold run.

| Checkout version | Cold LCP samples | Cold median | Warm median | Highest observed CLS |
|---|---|---:|---:|---:|
| Baseline after donation copy revision | 5,768ms, 5,712ms, 5,744ms | 5,744ms | 196ms | 0.00032 |
| Consent rendered on first response | 1,220ms, 1,528ms, 1,532ms | 1,528ms | 200ms | 0.00032 |
| Consent plus focused checkout shell | 1,520ms, 1,520ms, 1,508ms | 1,520ms | 208ms | 0 |

The old banner appeared after hydration and a 1.5-second timer. Rendering it server-side accounts for the measured cold LCP gain. The checkout shell removes the site-wide menu, ticker and newsletter from the donation form and keeps direct links to donation information, privacy, terms and contact. Its incremental LCP effect is inconclusive in this sample. Zero horizontal overflow was measured in all runs. Field LCP and interaction readiness require separate data.

The server reads a first-party cookie for returning consent choices. Choices stored by older versions in local storage migrate after hydration, so those visitors may briefly see the initial prompt on the first request after upgrade. The change persists the existing preference and does not verify consent enforcement for optional services.

| Follow-up batch | Local commit | Verification |
|---|---|---|
| Consent initial render | `ed26f06` | Production build, unit tests, five focused browser checks and the consent-only lab run |
| Checkout shell | `7dba6ee` | Production build, unit tests, checkout shell browser check and the final donation lab run |
| Mobile navigation focus | `2ce3b77` | Chromium verifies collapsed links, expansion and Escape focus restoration |

The final integrated production build, TypeScript, 29 unit tests and all 25 Chromium tests passed. The configured database still reports the missing `public_donors` view. Payment settlement, approved content, assistive-technology acceptance and moderated journeys remain pending.

## Release review

The responsibilities below are proposed review roles. Named owners and sign-off remain pending.

| Area | Review responsibility | Evidence to attach before rollout |
|---|---|---|
| Tokens, buttons and overlays | Frontend and design reviewers | Compare a public form, a confirmation dialog and the staff navigation at phone and desktop widths. Record contrast and reduced-motion results. |
| Shared data tables | Staff workflow reviewer | Check reading order, long identities, keyboard scrolling, column visibility and filter history using synthetic rows. |
| Editorial content and translations | YAD content reviewer | Approve the organization name, program descriptions, image credits, Khmer text and citations for public financial claims. |
| Donations and bookings | Payments and operations reviewers | Record test-mode payment and transfer outcomes, receipt status, failed and delayed confirmation, and restoration of the previous deploy. |
| Portal and staff permissions | Application owner | Verify anonymous redirects and permitted actions as a portal member, manager and administrator, using staging accounts. |
| Accessibility and task completion | Accessibility reviewer and participant coordinator | Record keyboard, VoiceOver and moderated journey results. Track completion and abandonment against the baseline with sample counts. |

Release decision remains pending. Retain the previous deployment identifier and use the staged journey results to make the release decision. A broken critical journey blocks rollout.

## Program pages: pending approvals

Released to `main` in `2be3474` on 2026-12-01 as a static design. CI and deployment were not monitored. Rows 026 and 027 above describe the earlier three program pages. The four current pages share [one layout](../src/features/Static/programs/detail/ProgramDetailPage.tsx), and their text and photos are in [the program content file](../src/shared/constants/programs.ts).

| Item | Status | What remains |
|---|---|---|
| Program photos | Pending | The pages and the homepage program rows reuse a few general YAD photos as temporary images. Replace them with 4–6 photos per program, with permission to show the children (the project owner has said YAD can provide these). Confirm the source and any editing of the current photos. |
| Impact photo description | Pending | The update using `donation-classroom.webp` describes it as "Students in a classroom". The image shows a group holding certificates. |
| Wording not taken directly from the brochures | Pending approval | Review the service-learning step titles and sentences ("Supported", "Trained", "Serving"), the headings "How the programs connect", "Growing through ACTIONS", "Growing leaders", "Rooted in", "Equal opportunities", "Learning, play and care", "More than porridge" and "Moments from YAD", the shortened core value descriptions, the program summaries and the shortened brochure tagline on `/programs`. |
| Claims checked against `CORE.md` | Corrected after `39b9f57` | The digital page now says "Mentorship" without promising it to each student. The porridge page card is titled "What the program includes", and the once or twice monthly frequency is attached to the porridge only. The brochure wording review above still applies. |
| Staff program management | Pending founder decision | **Admin > Programs** saves records that no public page reads, and its delete message says the program is removed from the website. Decide whether staff manage program content. |
| Unknown program addresses | Known limitation | An address such as `/programs/not-a-program` shows "Page Not Found" with HTTP status 200. |
| Human testing | Pending | With reduced motion, the pages showed no sideways scrolling at 390px and 1440px. Screenshots were reviewed by eye at 1440px, and at 390px for `/programs` only. Review of the other phone layouts and keyboard, screen reader, motion and real device checks remain. |

## Community center pages: pending approvals

The center pages are built from [the center content file](../src/shared/constants/centers.ts). CI and deployment were not monitored.

| Item | Status | What remains |
|---|---|---|
| Shared center details | Temporary, at the project owner's request | Ponlok Tompeang Center and YLC New Center (7NG) show the same summary, lessons, teaching support, YAD support, meals and events, and the same three photos. The details came from the earlier Ponlok Tompeang page. Confirm each for the new center and give it its own values. |
| Missing facts | Pending | Location, class days and times, and number of children show "To be confirmed" for both centers. Confirm what YLC and 7NG mean. |
| Spelling | Pending | The site shows "Ponlok Tompeang"; the owner has also written "Ponlork". |
| Photos | Pending | All center photos are general YAD photos marked "Temporary photo". Supply photos of each center, with permission to show the children, and confirm the source and any editing of the current ones. |
| Wording and grouping | Pending approval | Review "Two generations, one center", "Learn, play and care", "Center at a glance", "Inside the classroom", the learn and teach loop text, and the Learn, Play and Care grouping of the brochure activities. |
| Human testing | Pending | Keyboard, screen reader, motion and real device checks remain. |
