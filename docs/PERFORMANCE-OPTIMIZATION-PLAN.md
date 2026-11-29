# Performance optimization plan

Prioritized from the findings in [PERFORMANCE-AUDIT.md](PERFORMANCE-AUDIT.md). Ordered by measured
impact; shared causes first because every route had the same pattern. Results are in
[PERFORMANCE-OPTIMIZATION-REPORT.md](PERFORMANCE-OPTIMIZATION-REPORT.md).

## Batch 1: stop hiding the first paint and remove the animation libraries

| # | Task | Files | Acceptance |
| --- | --- | --- | --- |
| 1.1 | Page transition only on client-side navigation, with the Web Animations API | `src/shared/components/layout/PageTransition.tsx` | No animation on the page wrapper after the first load; LCP render delay no longer tied to hydration |
| 1.2 | Shared IntersectionObserver reveal: hide only content that starts below the screen; CSS transitions | `src/shared/lib/animations/reveal.ts`, `globals.css`, `RevealOnScroll`, `StaggerGroup`, `TextReveal`, `ImageRevealMask`, `AnimatedCounter` | Same props; nothing on screen is hidden; content visible without JavaScript; reduced motion shows everything |
| 1.3 | Remove Lenis and the ScrollTrigger refresher | `src/app/(main)/layout.tsx`, `lenis-provider.tsx`, `scroll-trigger-refresh.tsx`, `package.json` | Native scrolling; `lenis` and `@gsap/react` uninstalled |
| 1.4 | Hero drift and Our Story spine as CSS scroll-driven animations | `HomeHero.tsx`, `OurStory.tsx`, `globals.css` | No JavaScript while scrolling; static where unsupported |
| 1.5 | Navbar CTA pulse and magnetic hover without GSAP | `Navbar.tsx`, `useMagneticHover.ts` | Same behaviour; no GSAP import |
| 1.6 | GSAP only for the pinned Core Purpose panels, loaded on demand | `CorePurpose.tsx`, `gsap-config.ts` | GSAP absent from startup JavaScript; pin works on desktop; list layout under reduced motion |
| 1.7 | Delete unused components | `CommunityVoices`, `DonateHero`, `HorizontalScrollSection`, `HeroCollage` | Typecheck passes |

**Risk:** reveal timing differs slightly from GSAP easing. **Check:** browser walk-through at phone
and desktop widths, fast jump to the page bottom, reduced motion.

## Batch 2: fonts, icons and startup JavaScript

| # | Task | Files | Acceptance |
| --- | --- | --- | --- |
| 2.1 | Icon font limited to the 87 icons used, with a test for missing names | `src/shared/constants/material-icons.ts`, `src/__tests__/material-icons.test.ts` | Icon font about 16 KB; every icon renders as a glyph |
| 2.2 | Icon stylesheet added by a nonce'd inline script (not render-blocking), icons invisible until loaded, `<noscript>` fallback | `src/app/layout.tsx`, `globals.css` | No third-party stylesheet in the critical path; no icon names flashing |
| 2.3 | Icons a fixed 1 em box | `globals.css` | Desktop CLS ≤ 0.01 |
| 2.4 | Stored icon names checked against the list | `partner/page.tsx`, `event/page.tsx` | Unknown names fall back to a real icon |
| 2.5 | Khmer font not preloaded; Playfair Display italic only | `src/app/layout.tsx` | Fewer preloaded bytes; Khmer text still renders in Kantumruy Pro |
| 2.6 | Sentry loaded after `load` when idle through a tree-shaken wrapper, early errors queued | `src/instrumentation-client.ts`, `src/lib/sentry-browser.ts`, `src/shared/lib/when-idle.ts` | Sentry absent from startup JavaScript; errors before start still reported |
| 2.7 | Supabase client loaded after `load` when idle in `AuthProvider`, on click for sign-out; signed-out navigation if it fails to load | `AuthProvider.tsx`, `Navbar.tsx` | Supabase absent from startup JavaScript; signed-in navbar still correct |

**Risk:** Google Fonts subset URLs must list icons alphabetically, and a new icon must be added to the
list (the unit test enforces both). Sentry misses nothing that happens before it starts, because
errors are queued.

## Batch 3: images, accessibility and correctness

| # | Task | Files | Acceptance |
| --- | --- | --- | --- |
| 3.1 | Remove `priority` from the below-the-fold program image; `priority` → `preload` on heroes; logo `loading="eager"` | `ProgramCards.tsx`, `homepage.ts`, hero components, `Navbar.tsx` | One preloaded image per page |
| 3.2 | Small favicon and touch icon | `public/assets/images/yad-icon-64.png`, `yad-apple-touch-180.png`, `src/app/layout.tsx` | 44 KB favicon replaced by about 4 KB |
| 3.3 | Footer social links named; contrast fixes; heading order | `Footer.tsx`, `globals.css` (`--color-secondary-text`), affected components, `NewsletterSignup.tsx`, `DormitoryProgram.tsx`, `SlumEducation.tsx` | Accessibility 100 on all measured routes |
| 3.4 | `TextReveal` keeps its real text with spaces; no duplicate screen-reader copy | `TextReveal.tsx` | Heading names read once and correctly |
| 3.5 | Phones: opaque navbar instead of live blur; impact map pulse off under reduced motion | `Navbar.tsx`, `cambodia-impact-map.css` | No backdrop filter while scrolling on phones |
| 3.6 | Fix "bunkbed" icon; correct organization name in structured data and member titles | `services/page.tsx`, `layout.tsx`, member `[slug]` pages | Real icon; name matches the brochures |

## Batch 4: protection and documentation

| # | Task | Files | Acceptance |
| --- | --- | --- | --- |
| 4.1 | End-to-end guards: first paint not hidden, startup JavaScript excludes deferred libraries, icon subset not render-blocking, no stuck reveals, reduced motion | `tests/performance-guards.spec.ts` | Passes on the optimized build; would fail on the old one |
| 4.2 | Audit, plan, report and standards documents | `docs/PERFORMANCE-*.md` | Match the implementation and measurements |

## Verification procedure

1. `npx next typegen`, `npm run typecheck`, `npm run lint`, `npm test`.
2. `npm run build`; `npm run test:e2e` against the built site.
3. Lighthouse: six routes (`/`, `/about`, `/programs`, `/impact`, `/donate`, `/get-involved`), mobile
   and desktop, three runs each, same machine and settings as the baseline; compare medians.
4. Browser walk-through at 375 px and 1024 px: hero, reveals, Core Purpose pin, Our Story timeline,
   mobile menu, icons, console.
5. After deployment (separately authorised): PageSpeed Insights on yadkh.org.

## Progress

- [x] Batch 1
- [x] Batch 2
- [x] Batch 3
- [x] Batch 4
- [ ] Production deployment and PageSpeed Insights check (needs the owner's go-ahead to push)
- [ ] Field data (Chrome UX Report) review once enough visits are recorded
