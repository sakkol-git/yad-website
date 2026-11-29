# Performance standards

Rules that keep the public site fast. They come from what was measured in
[PERFORMANCE-AUDIT.md](PERFORMANCE-AUDIT.md) and fixed in
[PERFORMANCE-OPTIMIZATION-REPORT.md](PERFORMANCE-OPTIMIZATION-REPORT.md). Automated checks are in
`tests/performance-guards.spec.ts` and `src/__tests__/material-icons.test.ts`.

## Budgets

Measured with Lighthouse 12.8 and 13.6 (mobile preset: slow 4G, 4× CPU slowdown) against `next start`, median
of three runs. A change that breaks a budget needs a reason in its pull request.

| Measure | Budget | Measured after optimization |
| --- | --- | --- |
| Mobile Performance, key public routes | ≥ 85 | 87 to 93 (Lighthouse 12), 87 to 100 (Lighthouse 13) |
| Desktop Performance | ≥ 97 | 99 to 100 |
| Accessibility, every public route | 100 | 100 |
| SEO | 100 | 100 |
| Agentic Browsing (Lighthouse 13) | all scored checks pass | 3/3 |
| Cumulative Layout Shift | ≤ 0.01 | 0 to 0.001 |
| Total Blocking Time, mobile | ≤ 100 ms | 6 to 8 ms |
| Startup JavaScript (scripts in the server HTML), compressed | ≤ 240 KB | about 225 KB |
| Icon font | ≤ 25 KB | about 16 KB |
| Any single content image delivered to a phone | ≤ 150 KB | — |

The startup JavaScript is the React and Next.js runtime (about 110 KB) plus shared components.
Libraries that are not needed for the first view load later, and must stay that way:

| Library | When it loads |
| --- | --- |
| Sentry (`src/lib/sentry-browser.ts`, about 52 KB) | After the `load` event, when the browser is idle (`src/instrumentation-client.ts`) |
| Supabase browser client (about 62 KB) | After the `load` event, when idle, inside `AuthProvider`; on click for sign-out |

## JavaScript

- Server components by default. Add `"use client"` only to the component that needs state, effects
  or event handlers, not to the section around it.
- A library used by one feature is imported inside that feature, with `import()` when it is not
  needed for the first view. Optional work that every page does (error reporting, signed-in state)
  waits for `afterLoadWhenIdle` in `src/shared/lib/when-idle.ts`. Import named functions through a
  small wrapper module rather than `import("package")`, which pulls in the whole package. Never import it from a layout, the navbar or a shared animation
  component.
- No animation or smooth-scrolling libraries (GSAP and Lenis were removed). Use CSS transitions,
  CSS scroll-driven animations and the Web Animations API.
- No smooth-scrolling libraries. Native scrolling is faster, respects the visitor's settings and
  works with assistive technology.
- Scroll work belongs to `IntersectionObserver` or CSS scroll-driven animations, not `scroll`
  listeners. A `scroll` listener, where unavoidable, is `{ passive: true }` and does not read layout.

## Animation

- **Never hide what is already on screen.** The first paint is final. Entrance effects apply only to
  content that starts below the screen (`src/shared/lib/animations/reveal.ts` does this for
  `RevealOnScroll`, `StaggerGroup`, `TextReveal`, `ImageRevealMask` and `AnimatedCounter`).
- Content must be visible without JavaScript: hidden states are set by script, never by the server
  HTML.
- Animate `transform` and `opacity` only (and `clip-path` for the image mask). Do not animate width,
  height, top, margins, shadows or filters.
- Scroll-linked effects use CSS scroll-driven animations (`animation-timeline: scroll()` or
  `view()`) inside `@supports`, so unsupported browsers simply show the final state. Examples: the
  home hero drift and the Our Story spine in `globals.css`.
- Every animation has a reduced-motion path: hidden states live inside
  `@media (prefers-reduced-motion: no-preference)`, and anything that repeats is switched off under
  `prefers-reduced-motion: reduce`.
- Nothing loops forever except small decorative pulses, and those stop under reduced motion.
- No `backdrop-filter` on elements that stay on screen while scrolling on phones (the navbar uses a
  near-opaque background below `md`).

## Images

- Use `next/image` with an accurate `sizes`. A full-width image is `100vw` on phones; an image in a
  7-of-12 column on desktop is about `60vw`.
- Only the image that is the page's LCP element gets `preload` (the replacement for the deprecated
  `priority`). Everything else stays lazy. One preloaded image per page.
- Give every image dimensions or a sized container so it cannot shift the layout.
- Source photos belong in `public/assets/images` as WebP. Vercel serves resized AVIF or WebP copies.
- Icons for the browser tab and home screen use the small copies (`yad-icon-64.png`,
  `yad-apple-touch-180.png`), not the full logo.

## Fonts and icons

- Text fonts come from `next/font/google` in `src/app/layout.tsx`, which self-hosts them. Preload
  only faces the first view needs. The Khmer face is not preloaded, and only the italic Playfair
  Display is loaded.
- Icons are Material Symbols, limited to the names in `src/shared/constants/material-icons.ts`.
  To use a new icon, add its name to that list (in alphabetical order); the unit test fails
  otherwise. Icon names stored in the database go through `materialIcon(name, fallback)`.
- The icon stylesheet is added by a small inline script so it never blocks the first paint. Icons
  are a fixed 1 em square and stay invisible until the font arrives, so they cannot shift the layout
  or flash their names.

## Rendering and delivery

- Public pages render per request because of the nonce-based Content Security Policy. Keep their
  data reads in `src/server/public-data.ts` (cached, invalidated by staff edits) so rendering stays
  fast.
- Do not move pages to static rendering by loosening `script-src`. That trade needs an explicit
  security decision.
- Functions run in `sin1` (Singapore), next to Supabase and close to visitors in Cambodia.

## Accessibility

- Accessibility stays at 100 on every public route, and automated checks are not the whole job:
  check keyboard focus, labels and reduced motion by hand for interface changes.
- Small text (under 18.66 px bold or 24 px regular) needs 4.5:1 contrast. On cream and white that
  rules out `text-secondary` (#e08c00) and faded `text-on-surface-variant/50` to `/70`. Use
  `text-secondary-text` (#8a5600) or full `text-on-surface-variant`.
- Icon-only links and buttons need an `aria-label`; the icon gets `aria-hidden="true"`.
- Headings go down one level at a time. Section headings in the footer start at `h2`.
- Animated headings keep their real text in the DOM, with real spaces, so screen readers, search
  engines and browser agents read the sentence once.

## Checking a change

1. `npx next typegen`, `npm run typecheck`, `npm run lint`, `npm test`.
2. `npm run build`, then `npm run test:e2e`. The performance guards run there.
3. For layout, animation, font or image changes, run Lighthouse on the affected routes, mobile and
   desktop, three times each against `next start`, and compare medians with the budgets above.
   `npx lighthouse <url> --preset=desktop` (omit `--preset` for mobile).
4. After release, check PageSpeed Insights for the production URL. Its "field data" section
   (real visitors, needs enough traffic) is the measure that matters most.
