# Staff portal UI standard (`/admin`)

This is the standard for every page and component under `/admin`. Where it disagrees with
`docs/UiDesignGuidelines.md`, this document wins inside the staff portal. In particular, these parts of the
public-site guide do **not** apply here:

- §1 "Micro-Interactions" and §2.4 hover animations (`hover:scale-105`, `hover:-translate-y-1`, sliding arrows)
- §2.2 glassmorphism and §1 blurred glows

## Brief

- **Who:** YAD administrators and managers. Many read English as a second language. They work on laptops and phones.
- **Job:** clear what is waiting on staff (applications, volunteers, inquiries, bookings to confirm), then keep
  records correct.
- **Character:** a calm, dense work tool. Every page works the same way, so staff learn it once.

## Tokens

| Name     | Token                              | Hex                | Use                                                         |
| -------- | ---------------------------------- | ------------------ | ----------------------------------------------------------- |
| Forest   | `primary`                          | #0f4c3a            | Main action, selected nav item, links, "done / good" status |
| Canvas   | `surface-container-low`            | #f3f4f1            | Page background                                             |
| Paper    | `surface-container-lowest`         | #ffffff            | Tables, panels, dialogs                                     |
| Ink      | `on-surface`, `on-surface-variant` | #111413, #3a4440   | Text, secondary text                                        |
| Hairline | `outline-variant`                  | #afc4b5            | 1px borders between surfaces and rows                       |
| Amber    | `warning` / `warning-container`    | #e08c00 on #fff0c2 | **Only** "waiting on staff"                                 |

Status tones come from `src/shared/lib/status.ts` and use `success`, `warning`, `info`, `error` and neutral
(`surface-variant`). No component keeps its own colour map.

## Type

- Plus Jakarta Sans everywhere. Playfair Display only for the page `h1` (`AdminPageHeader`).
- Scale: 12px meta · 14px body, tables, controls · 16px section and dialog titles · 20px queue and stat numbers ·
  28px page title.
- Weights: 400 body, 600 labels and buttons, 700 titles.
- `tabular-nums` on every number. Sentence case everywhere: no `uppercase`, no `kicker-label`, no
  `toUpperCase()` in admin.
- Descriptions and essays stay under 75 characters per line (`max-w-prose`).

## Surfaces, radius, motion

- The canvas is `surface-container-low`. Work surfaces are white with a 1px `outline-variant` border and no shadow.
- `shadow-md` is only for things that float: dialogs, menus, toasts, the phone sidebar.
- Radius: `rounded-control` (6px) for controls, badges and surfaces. `rounded-full` is only for avatars and status dots.
- Motion only answers an action: dialog and menu open (`--motion-overlay`), a changed row flashes once
  (`row-confirm`), toasts. Nothing animates on page load or hover. `motion-reduce` is respected everywhere.

## Layout

```
┌ sidebar 288 ─┬───────────────────────────────────────────────┐
│ YAD staff    │ Page title (Playfair 28)        [Primary act] │
│ ▔▔krama▔▔    │ One-line description (optional)               │
│ Overview     │ ┌ stat strip (only where it drives action) ┐  │
│ Programs     │ └───────────────────────────────────────────┘  │
│ People       │ ┌ filter row ─────────────────── 12 results ┐  │
│ Operations   │ │ table header (sticky)                     │  │
│              │ │ rows · status badge · row actions (right) │  │
│ role, Sign   │ │ Showing 1–10 of 134 · ‹ Page 1 of 14 ›    │  │
│   out        │ └───────────────────────────────────────────┘  │
└──────────────┴───────────────────────────────────────────────┘
```

- Content is left-aligned. Numbers and row actions are right-aligned.
- `AdminPageLayout` sets the only content width (1440px).
- Page titles equal the sidebar label (`src/shared/components/admin/nav.ts`).

## Components (use these, not raw elements)

| Need              | Component                                                                                                                                                                                           |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --- | ----------------------------------------------- |
| Page frame        | `AdminPageLayout` + `AdminPageHeader` (title, description, `actions`)                                                                                                                               |
| Button            | `Button` with `size="md"` (default in admin) or `size="compact"` in rows; `variant`: `primary`, `neutral` (Cancel and other secondary actions), `danger`, `danger-outline` (Reject next to Approve) |
| Icon-only control | `IconButton` (required `label`, shows a tooltip)                                                                                                                                                    |
| Row actions       | `RowActions`: one visible text action and an overflow `Menu`, with Delete last                                                                                                                      |
| Status            | `StatusBadge domain=… value=…`; status changes through `RowActions` status items                                                                                                                    |
| Table             | `DataTable` only (sorting, page size, sticky header, empty states, pagination)                                                                                                                      |
| Filters           | `FilterBar` (URL-driven search and selects, Clear filters, result count)                                                                                                                            |
| Empty             | `DataTable` `empty` / `noResults`, rendered by `EmptyState`                                                                                                                                         |
| Loading, failure  | `admin/loading.tsx` skeleton, `LoadError` inside the page frame                                                                                                                                     |
| Numbers summary   | `StatStrip` (only where the numbers lead to action, unfiltered values)                                                                                                                              |
| Dialog            | `Dialog` + `DialogContent size="sm                                                                                                                                                                  | md  | lg"`+`DialogHeader`/`DialogBody`/`DialogFooter` |
| Confirm           | `ConfirmationDialog` for every delete, reject, cancel or money action                                                                                                                               |
| Field             | `FormField` around `FormInput` / `FormSelect` / `FormTextarea` / `MoneyInput` / `FileInput`                                                                                                         |
| Dates, money      | `src/shared/lib/format.ts`                                                                                                                                                                          |

## Forms

- Single column in `md` dialogs. Two columns only for short pairs (first/last name, start/end date).
- Long forms get 16px section headings.
- Labels are linked to their fields. Mark the rarer case: "(optional)" when most fields are required, "\*" when most are optional.
- Placeholders show a format ("012 345 678"), never a repeat of the label.
- Errors appear next to the field, plus a summary at the top that links to each field. Focus moves to the first error.
- Submitting shows "Saving…" and blocks a second submit. Typed values stay on error. Success means a toast, the
  dialog closes and the page refreshes.

## Words

| Situation    | Write                                                           | Not                                                         |
| ------------ | --------------------------------------------------------------- | ----------------------------------------------------------- |
| Create       | Add event · toast "Event added"                                 | Create New Event, Submit                                    |
| Edit         | Save changes · toast "Changes saved"                            | Update, Submit                                              |
| Delete       | Delete donor · toast "Donor deleted"                            | Confirm, "deleted successfully"                             |
| Status       | Mark as reviewed · toast "Marked as reviewed"                   | "status updated to Reviewed"                                |
| Working      | Saving…, Deleting…                                              | Processing...                                               |
| Error        | "Couldn't delete this partner. Refresh the page and try again." | "Failed to delete partner", "An unexpected error occurred." |
| Nothing yet  | "No partners yet." + Add partner                                | "Nothing here yet — check back soon."                       |
| No results   | "No partners match this search." + Clear search                 | "No partners found."                                        |
| Load failure | "Partners couldn't be loaded." + Try again                      | red text with an error code                                 |

Sentence case. Errors say what happened and what to do, and never apologise. One name per action through the
whole flow.

## Accessibility checklist (every page)

- [ ] Each page has exactly one `h1`, equal to the sidebar label.
- [ ] Every control can be reached and used by keyboard, with visible focus (`ring-2 ring-primary`).
- [ ] Every icon-only control has a name and a tooltip.
- [ ] Every field has a linked label. Errors are announced (`role="alert"`) and linked (`aria-describedby`).
- [ ] Touch targets are at least 44px under 768px wide. No horizontal page scroll at 390px.
- [ ] Text contrast is at least 4.5:1. Placeholders use `on-surface-variant` at 80% or more.
- [ ] `prefers-reduced-motion` stops every animation. Forced-colors mode keeps focus outlines.
- [ ] Dialogs trap focus, close on Escape and return focus to the control that opened them.

## PR checklist

- [ ] Uses the page frame, DataTable, FilterBar, StatusBadge, RowActions, Dialog sizes and FormField.
- [ ] No raw `button`, `table`, `select`, `input`, `textarea`; no `confirm(`; no `lucide-react`; no
      `toLocaleDateString(` (ESLint enforces these in admin paths).
- [ ] No `uppercase`, `kicker-label`, `hover:scale-*`, `hover:-translate-y-*`.
- [ ] Words follow the table above. Toast verbs match their button verbs.
- [ ] Amber appears only for "waiting on staff".
- [ ] Every number on screen comes from a query.
