# Core reference alignment status

Implemented against the approved brochure transcription in docs/documents/CORE.md.

## Completed

- Public contact page address, telephone and email corrected; footer general email aligned.
- Public dormitory display terminology uses DYTP while existing URLs remain valid.
- Homepage cards present dormitory training, digital literacy and community education, followed by the additional nutrition initiative.
- Digital literacy describes grades 10–12, computer access, literacy and mentorship.
- Nutrition detail uses the brochure's once-or-twice-monthly frequency and 80–150 participants per gathering, with source qualification.
- DYTP detail replaces the current 18-student assertion with the brochure's 25-student account and inclusive gender description.
- Homepage and impact summary identify the brochure source for 25 students and 500+ children.
- Public impact map, fictional journey KPIs, attributed sample stories and homepage sample partner/quotes withdrawn pending evidence.
- Unsupported history timeline dates and predecessor names replaced with brochure-backed educational access, service learning and organizational purpose.
- ACTIONS values added to About.
- Homepage FAQ, organization schema and machine-readable summary corrected.
- Donation percentage claim removed from donor page.
- Existing English and Khmer footprint dictionary descriptions aligned. Khmer editorial sign-off remains pending.

## Confirmation register

| Item | Evidence needed | Current disposition |
|---|---|---|
| Office hours | Operator-approved schedule | Existing hours retained pending confirmation |
| Service prices and inclusions | Operator tariff and current booking records | Existing service copy retained |
| Privacy email and refund terms | Policy-owner approval | Existing policy text retained |
| Map shortcut and social destinations | Confirmed destination | Links retained pending owner check |
| Member stories, named testimonials, photographs | Source statement and publication consent | Existing database biographies retained; sample homepage and impact stories unmounted |
| Impact locations, allocation percentages, cost equivalences, growth series and placement rates | Dated, approved source datasets | Illustrative components unmounted; dormant fixture constants remain for later replacement |
| Current occupancy and reach | Dated operational report | Brochure account explicitly qualified; no claim of current counts |
| Khmer terms | Fluent editorial review | Dictionary edits are provisional translations |
| Live records, reports and protected states | Approved public export and role-appropriate walkthrough | Source audit only |

## Phase 4 design review: additional confirmations

These are existing statements or behavior found during the calm-page restyle. The design work
preserves them; it does not establish their accuracy or authorize policy changes.

| Item | Evidence needed | Current disposition |
|---|---|---|
| Volunteer accommodation and dining prices | Operator tariff: volunteer page says group dorm $8/person and lunch $3.50; Services says group (minimum 5) $6/person and meals $2 | Both existing price lists retained; confirm whether these are distinct packages |
| Volunteer itinerary and application destination | Approved activities, inclusions and correct application journey | Excursions and activities retained; “Apply to Volunteer” still links to the student application at `/apply` |
| Student application requirements and turnaround | Confirm essay minimum in words or characters, and the 2–3 week reply promise | Existing 100-word helper and 100-character browser minimum retained; no validation-policy change |
| Local payment turnaround and notification | Finance workflow and tested email behavior | Existing under-two-hours verification and confirmation-email wording retained; no real transfer tested |
| Financial report publication claims | Approved PDFs, audit status and availability of 2015/2017 reports | Existing empty-state copy retained; local report fixtures are not publication evidence |
| Legal effective dates and privacy contact | Policy-owner approval of a fixed effective date and contact address | Current code derives the date from the current month; policy text and email retained |
| Error notification promise | Verified monitoring/alert delivery | Existing “Our team has been notified” wording retained; no production alert was triggered |

## Traceability

The matrix preserves the audit's original source excerpts and baseline. Several fixes apply to multiple rows. Removed public imports constitute withdrawal rather than deletion of reusable chart or story implementations. Do not re-enable those components until their evidence items are resolved.

The original audit appendices are inventories, not proof that live records have been checked. Booking and legal evidence still require their own authoritative sources. Pending confirmation is not approval to rewrite operational promises.

## Verification

Run type generation, typecheck, lint, unit tests, production build and public Playwright tests. Browser tests use an unavailable-provider fixture and cannot establish live database correctness. The impact browser assertion now checks the brochure attribution instead of an illustrative location table.

## Owner-requested impact presentation update

The owner requested removal of public sample/mock remarks while retaining the current figures,
dates, province breakdown and stories, and adding the shared Cambodia map to the homepage.
Preview labels and editorial replacement instructions are no longer shown in the shared impact
components (including community cards reused on News). This is a presentation decision, not data
verification. `src/shared/constants/impact-updates.ts` retains `isSample` and source notes.

- [ ] Owner to replace provisional impact metrics, province figures, reporting periods and stories
  with real data and approved sources; update image/date details and clear `isSample` only after verification.
