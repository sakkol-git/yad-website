# Public site design guidelines: "Many Hands"

> Staff portal (`/admin`): follow [`ADMIN_UI.md`](./ADMIN_UI.md) instead. The rollout across the
> site is tracked in [DESIGN-REFACTOR-PLAN.md](./DESIGN-REFACTOR-PLAN.md). Speed and accessibility
> rules are in [PERFORMANCE-STANDARDS.md](./PERFORMANCE-STANDARDS.md) and apply to everything here.

The public site looks warm, hand-made, hopeful and Cambodian: one big statement per section,
a hand-drawn mark on the words that matter, solid colour paper cards and taped photo prints on a
cream table, krama check as the accent, and dashed paths that turn lists into journeys.

## Building blocks

Use these from `@/shared/components/editorial` rather than restyling by hand.

| Component | Use it for |
| --- | --- |
| `Kicker` | The small label above a section statement (`tone="light"` on forest) |
| `Mark` | One hand-drawn mark per section: `marker` (default), `circle` or `scribble`; `accent` sets the words in Playfair italic |
| `PageHero` | Expressive and warm inner pages: kicker, statement, intro, optional photo print and actions |
| `CalmHeading` | One immediately visible h1, kicker and optional introduction for forms, money, accounts and long reading |
| `PaperCard`, `PaperChip`, `PAPER_TONES` | Solid colour cards (`forest`, `butter`, `sky`, `paper`), optional `tape`, `tilt`, `number`, `href` |
| `PhotoPrint` | A photo as a taped print with an optional caption |
| `JourneyPath` | Dashed connector behind a row of items (wide screens) |
| `KramaBand` | Krama strip as a divider or the edge of a colour block |

Example section:

```tsx
<section className="bg-background py-24 lg:py-32">
  <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <Kicker>Our story</Kicker>
    <h2 className="text-[2.6rem] leading-[1.02] tracking-tighter text-on-surface sm:text-6xl">
      Our <Mark variant="scribble" accent className="text-primary">evolution</Mark>.
    </h2>
    <div className="mt-14 grid gap-10 md:grid-cols-3">
      <PaperCard tone="forest" tilt="left" tape number="01">…</PaperCard>
      <PaperCard tone="butter" tilt="right" tape number="02">…</PaperCard>
      <PaperCard tone="sky" tilt="slight" tape number="03">…</PaperCard>
    </div>
  </div>
</section>
```

## Rules

**Colour.** Cream canvas (`bg-background` inside `.public-site`), white `paper` for forms and long
reading, `primary` forest for headlines, buttons and at most one feature block per page plus the
footer. Butter and sky for the second and third cards. Saffron (`secondary`) is for marks only; use
`text-secondary-text` for small saffron text. Coral only for small stickers and krama.

**Type.** Plus Jakarta Sans everywhere, at normal or heavier weight (`font-light` is not loaded;
do not use it in new code). Playfair Display italic only for a few accent words in a statement,
for numbers used as words, and for photo captions. Never italic or tight tracking on Khmer.

**Shape.** `rounded-md` cards with a soft deep shadow. Tilts only from tablet width up and never on
anything that holds a form field. Tape only on things that are "paper": cards, prints, notes.
No glass panels or blurred floating cards.

**Restraint.** One mark per section. Turn the style down where the visitor is doing something
serious: donation, payment, forms, accounts and legal pages stay calm (cream, kicker, one headline,
straight white cards, no decoration near inputs). Use `AuthCard` for public account and newsletter
tasks. Keep form fields on white with `rounded-control`, normal-weight text and visible green focus
rings; preserve labels, validation, action handlers and keyboard order. Root failure screens must
remain readable if the layout stylesheet or icon font cannot load.

**Motion.** Never hide content that is already on screen. Use `RevealOnScroll` / `StaggerGroup`
for entrances; marks and spines draw with CSS scroll-driven animation. Everything must read
correctly with JavaScript off and with reduced motion on.

**Words.** Copy comes from the YAD brochures (`docs/documents/CORE.md`) or the owner. Do not invent
slogans, captions, figures or quotes; propose them for approval instead.

**Accessibility.** Marks, tape, tiles and numbers are `aria-hidden`; headings remain real text.
Text on every card tone meets 4.5:1. Linked cards have a visible focus ring.
