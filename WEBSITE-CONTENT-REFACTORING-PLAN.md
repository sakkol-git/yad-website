# YAD website content refactoring plan

## 1. Executive summary

Correct the public office address and phone first. The contact page sends visitors to a different Phnom Penh district and phone number from the brochure. Then retire unsupported financial illustrations and program counters. The dormitory overview claims 120 current residents, its detail page says 18, and the undated brochure describes support for 25 first-generation university students. None establishes today’s occupancy.

## 2. Objectives and scope

Baseline: Git revision 924984e. Scope includes public, authentication, payment, newsletter, member and staff pages and their shared content. This is a source audit and implementation plan. Findings about website claims describe source text; reachability does not prove that every branch is currently displayed. Keep current routes, layout, forms, validation, permissions, payment settlement and data contracts throughout implementation.

## 3. Authority and factual boundaries

The project owner’s [core reference](docs/documents/CORE.md) identifies the two one-page WHAT-WE-DO brochures as controlling. Both local PDF hashes match the reference. Use the named panels below to resolve disputes.

| Panel | Authority and website use |
|---|---|
| A, What We Do | Full name is Youth Advancement for Development Organization (YAD), an independent Cambodian NGO. A decade of educational work preceded formal establishment. No founding year is specified. |
| A, About Us | Vision is to empower youth to become leaders who drive positive change. Mission combines educational access and innovation with community learning and service leadership. Residents gain experience by teaching in local communities. |
| A, ACTIONS | Aspiration, Collaboration, Thoughtfulness, Integrity, Opportunity, Nurturing, Sustainability. Describe these as values and keep this order. |
| A, Our Impact | Thousands served historically; brochure describes 25 first-generation university students supported and opportunities for 500+ children. Preserve population, activity and time qualification. Female candidates receive particular emphasis; eligibility is inclusive. |
| A, cover | The printed tagline concerns empowering a new generation of young leaders. It is campaign copy, distinct from legal identity. |
| B, Objective 1 | DYTP supports rural students pursuing university in Phnom Penh with affordable housing, academic resources, leadership, English, life skills and work experience. |
| B, Objective 2 | Digital access, literacy, mentorship and life skills for high school students, particularly grades 10–12. |
| B, Objective 3 | Phnom Penh community centers provide food, English, computers, library and trips, crafts, hygiene, parent engagement and recreation. |
| B, Other Initiative | Nutrition is an additional initiative. Partners prepare meals once or twice monthly for 80–150 children per occasion in the brochure account. Activities include hygiene, reading and community cleanup. |
| B, Get Involved | Short- and long-term volunteers, individual donors and partners are welcome. No cost equivalence, placement guarantee, room rate or tax status is established. |
| B, contact and visual material | Use the printed office address, telephone/Telegram and email in the matrix. Facebook page name is supplied. Destination behind the printed redirect and identities or outcomes inferred from photos require verification. |

## 4. Website inventory

[Route and dependency inventory](docs/content-audit/ROUTES.md) · [Source and copy inventory](docs/content-audit/SOURCES.md). Each route entry lists its entry point and reachable local content sources, including enclosing layouts. The source appendix gives line-level extracts for shared components, metadata, labels, conditional UI, dialogs, error messages, mail and dictionaries. It includes some technical literals for traceability.

## 5. Current content assessment

The program overview’s three objectives broadly follow brochure B, while homepage cards elevate nutrition into a primary objective and omit digital literacy. Fundraising illustrations turn education and housing activities into promises about what a particular gift buys. Several of the underlying datasets explicitly identify themselves as placeholders. Operational labels such as booking status, payment state and application decisions have a different authority: the corresponding server workflow.

## 6–8. Page analysis, refactoring matrix and proposed copy

Use the [finding register](docs/content-audit/MATRIX.md) for exact source extracts, affected routes and sections, actions, brochure references, proposed text, priority, dependencies and acceptance checks. Use the [route disposition and file checklist](docs/content-audit/CHECKLIST.md) to assign implementation work. A VERIFY entry is an instruction to obtain evidence before publication. Missing brochure coverage alone does not invalidate a legitimate service or someone’s biography.

## 9. Missing content integration

On the homepage present the three program objectives in brochure order, followed by the nutrition initiative. Reuse the existing programs destination for digital literacy; retain existing detail URLs. Add ACTIONS beneath the core purpose section. On the residence detail page add: “The program particularly encourages applications from young women. Students of other genders are also welcome.” Validate that the application form and published eligibility communicate the same scope.

## 10. Obsolete content removal

Remove fixture-backed metrics from visible charts, accessible tables, tooltips, animated counters and social previews together. Suppress sample partner and testimonial records pending approval. Keep the donation amount selector functional when removing its unsupported outcome estimate. Do not rewrite a contributor’s attributed words as brochure copy.

## 11. Terminology and messaging

Use the full organization name on institutional introductions and YAD thereafter. Use DYTP for the program and “dormitory residents” for its participants. Use “community children and youth” where the audience is mixed. Distinguish meals per gathering, children offered educational opportunities, residents housed and cumulative people served. Never substitute one unit or time interval for another.

## 12–13. Consistency and source ownership

Store official general contact and identity in the existing site constants and have Footer, Contact and OrganizationSchema read them. Keep privacy requests and email senders independently configured. Align the homepage cards, program detail headings, FAQ and schema catalog around one display name per program, independent of slugs. Keep dated impact evidence distinct from the brochure snapshot. For each future metric record owner, reporting interval, population, unit and source before approving any visible number. No database change is needed for the brochure copy.

## 14. SEO and localization

Check page title, description, Open Graph, social-image text, FAQ, Organization and breadcrumb JSON-LD against visible text. Preserve canonicals, IDs and sitemap destinations. Inspect the plain-text summary separately and confirm whether the build actually serves it. English and Khmer dictionaries exist, but most JSX is literal English. Updating dictionary keys alone cannot translate hardcoded content. The matrix supplies parallel edits for the existing footprint keys. Require a Khmer editorial review for new program names and policy terminology; the brochures provide no approved Khmer glossary. Keep names, dates, mailto/tel targets and quantities equivalent in both locales.

## 15. Prioritized implementation roadmap

| Phase | Work order and dependencies | Exit check |
|---|---|---|
| 1. Critical corrections | Correct contact targets; withdraw illustrative financial series and guaranteed donation outcomes; remove conflicting current counters. Coordinate shared constants and mounted components in one release. | Contact links resolve to printed targets. Search rendered pages and accessible tables for each withdrawn claim. Exercise donation selection and checkout with test data. |
| 2. Identity | Apply approved name and mission to site constants, homepage introduction, About, FAQ and schema after agreeing on the shared wording. | First mentions and structured data identify the same organization; no unsupported founding year. |
| 3. Existing pages | Implement file checklist in route groups, starting with programs, impact, financials, giving and services. Confirm operational prices, schedules and policies with owners. | Match every accepted finding to a rendered before/after and source reference. |
| 4. Missing information | Integrate digital literacy, nutrition distinction, values and inclusive DYTP audience using existing sections. | All three objectives are discoverable; nutrition is clearly an additional initiative. |
| 5. Centralize | Connect shared contact, program names and evidence-bearing metrics to the consumers listed above. | One edit changes all intended occurrences without changing stored keys, URLs or records. |
| 6. Secondary content | Review locale pairs, social previews, email, schema, hidden states, hints, receipts and status labels with relevant owners. | Inspect rendered EN/KM content and link targets; status text matches actual state. |
| 7. Verification | Repeat independent route enumeration and compare against the inventory. Test mobile and desktop, keyboard navigation, error/empty/success states and read-only authenticated fixtures. | Every issue has evidence, owner resolution or explicit hold. No placeholder measurements, broken paths or private records in public responses. |

## 16. File-by-file checklist

The checklist links each actionable source to its findings. Update consumers in the route inventory at the same time as the supplying constants. A shared-source correction may affect many routes but counts once per distinct finding.

## 17. Dependencies and unresolved evidence

Public member biographies/photos, donor recognition, partner listings, events and annual reports come through src/server/public-data.ts and its repository/service methods. Audit an approved public export by record ID, locale and publication date; obtain consent records separately where relevant. For reports inspect the actual linked file and reporting year. For bookings confirm current tariffs with the operator and stored room records. For legal terms and receipts obtain signed policy and finance approval. Staff edits, published records, externally hosted media and authenticated screen states were not observed. Seed rows are fixtures, never evidence of real participants. Avoid copying personal records into the audit.

## 18–19. Acceptance and regression checklist

- Resolve every matrix item with an accepted edit or recorded owner decision.
- Verify the headline, screen-reader text, tooltips, social metadata, FAQ and translations for each corrected claim.
- Compare both mobile and desktop menus. Confirm the displayed general phone/email match the actual link destinations.
- Walk through public detail, empty database, unavailable provider, successful submission and error states. Confirm privacy and publication filters continue to hold.
- Exercise signup, application, donation and booking journeys with test fixtures. Verify financial figures remain derived from their existing operational records.
- Check legal or attributed text against its own approved source, then have an independent reviewer reconcile the route manifest and findings before release.

## 20. Coverage and completion


Independent filesystem enumeration and the import-based inventory both found **59 page templates**. All 59 have source-level inventory and route dispositions (**100% route discovery coverage**). This includes 4 dynamic page templates. The source pass indexed 334 files with text candidates, including 93 component TSX files. This is a count of source files screened, not a count of verified live screens.

The finding register contains **50 distinct section-level findings**: 21 replacements, 9 updates, 7 removals, 5 terminology standardizations, 1 addition and 7 owner-verification items. The program-card replacement also restores a missing objective. Current public database rows, protected views, externally linked documents and localization sign-off remain outstanding. There is no defensible percentage for coverage of individual live records or human-reviewed sentences.

## Implementation follow-up

See [completed corrections and confirmation register](docs/content-audit/IMPLEMENTATION-STATUS.md) before implementing remaining findings.
