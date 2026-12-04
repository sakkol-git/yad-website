# Photography stage 5: public UI audit and polish

Stage 5 reviews the public site after the photo expansion in stage 4 (d4bcbd9). It fixes the
layout, repetition and touch problems found. Owner decisions from earlier stages are unchanged:
galleries stay visible, there are no photo counts, backgrounds are cream with white cards, and the
design, staff-only /login and static bank QR donation all stay the same.

## How it was checked

- **Candidate.** A production build (`next build` and `next start`) using CI placeholder settings.
  Supabase reads fail with placeholder settings, so member, donor, event and news lists show their
  empty states. All verification here is **fixture-based**.
- **Routes.** The 25 public routes listed in the stage 5 brief.
- **Widths.** 320, 375, 768, 1024 and 1440 px, checked by a scripted audit. It measured horizontal
  overflow, eager versus lazy images, images repeated on a page, missing alt text, interactive
  targets under 24 px and page height. Full-page screenshots were taken at 375 and 1440 px after
  scrolling, so the reveal animations had run.

## Problems and repairs

| Route                            | Viewport | Severity | Problem                                                                                                                        | Repair                                                                                                                                                                                                                                                                       |
| -------------------------------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                              | ≥1024    | High     | Program cards stretch to the photo block's height (about 800 px), leaving about 400 px empty between the summary and the link. | From desktop width, each card is at least square and sits centred beside its photos. It lists what participants receive (`offers` in `programs.ts`, from the brochure), and grows only if that content is taller than the square. On phones the card keeps its natural size. |
| `/`                              | 320–375  | Medium   | Link labels such as "Explore Digital Innovation & IT Literacy" wrapped awkwardly.                                              | The visible label is now "Explore the program". The program name is kept for screen readers.                                                                                                                                                                                 |
| `/programs/community-education`  | all      | High     | Each activity note showed the first photo of its album, so 8 photos appeared twice.                                            | Activity notes show their icon. "View photos" still jumps to the album.                                                                                                                                                                                                      |
| `/programs/community-education`  | 320–375  | High     | Albums stacked 3 full-width photos each, making the page about 19,000 px tall at 375 px.                                       | On phones, the first photo is full width and the next two sit side by side. The page is now 14,356 px tall at 375 px.                                                                                                                                                        |
| `/programs/porridge-nutrition`   | ≥1024    | Low      | The 4-photo album left one photo alone on a second row.                                                                        | Four-photo albums use 2 columns, and 4 from desktop width.                                                                                                                                                                                                                   |
| Paired photo prints (all routes) | 320–375  | Low      | Captions on small paired prints wrapped unevenly over 3–4 lines.                                                               | Captions are balanced, slightly smaller on phones and use tighter line spacing.                                                                                                                                                                                              |
| `/about`, `/event`, `/partner`   | all      | Medium   | The hero photo was repeated in the page's photo section.                                                                       | The section uses a different photo that was already approved and recorded in `public-page-photography.ts` (photos 118, 139 and 99).                                                                                                                                          |
| `/contact`                       | all      | Medium   | The email and phone links were 18 px tall.                                                                                     | Both links are at least 44 px tall.                                                                                                                                                                                                                                          |
| `/community-centers`             | all      | Accepted | The "Explore community education" link is under 24 px tall.                                                                    | No change. It is an inline link within a sentence, which WCAG 2.5.8 exempts.                                                                                                                                                                                                 |

After the repairs, no route has horizontal overflow at any width, and no image repeats within a
page. Every page has at most one eager image, and lazy images below the screen stay unloaded until
they are scrolled to.

## Before and after

| Before                                                                                   | After                                                                                  |
| ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| ![Homepage program cards before](photo-stage5/home-1440-before.jpg)                      | ![Homepage program cards after](photo-stage5/home-1440-after.jpg)                      |
| ![Community education at 375 px before](photo-stage5/community-education-375-before.jpg) | ![Community education at 375 px after](photo-stage5/community-education-375-after.jpg) |

## Verification

| Check               | Result                                                        |
| ------------------- | ------------------------------------------------------------- |
| `npx next typegen`  | Passed                                                        |
| `npm run typecheck` | Passed                                                        |
| `npm run lint`      | Passed                                                        |
| `npm test`          | 199 passed                                                    |
| `npm run build`     | Passed, with CI placeholder settings                          |
| `npm run test:e2e`  | 74 passed, 17 skipped (the skips depend on data or sign-in)   |
| Scripted audit      | 25 routes × 5 widths: no overflow, no repeats, no missing alt |

These checks ran under Node 26, not the Node 22 that CI uses.

The contact, apply, booking and donation forms were not changed in this stage. Their contracts were
exercised only through the existing e2e tests, against placeholder providers.

## Not exercised

- Member and donor detail pages and the member photo viewer: no records exist with placeholder
  Supabase settings.
- "Meet our community" on the homepage, and the news and event lists: they show their empty states
  only.
- Signed-in staff views, sandbox payment settlement and deployed database behaviour.
- Browser zoom and landscape phones were not screenshot. No layout in this stage depends on them,
  but they still need a human check.

## Still awaiting confirmation

Unchanged from stage 4 (`PHOTO_STAGE4.md`). Every library export stays
`owner_records_pending`. Identities, dates, center attribution, locations and publication
permission for the photographs still need the owner's confirmation.
