# Design refactor plan: "Many Hands" across the website

**Status:** approved by the owner with the recommended answers to section 10. Phase 1 built (not yet released).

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

### Phase 1 (built, awaiting review)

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


### Phase 2 (built locally, awaiting owner approval to push)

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
- Local production Lighthouse measurements are recorded below when complete.
- Release requires owner approval as requested in the Phase 2 handoff. CI/deployment and
  production-site monitoring are outside this release step.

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
