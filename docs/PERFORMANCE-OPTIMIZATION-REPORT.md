# Performance optimization report

Work of 29 November 2026 on the public site. Findings are in
[PERFORMANCE-AUDIT.md](PERFORMANCE-AUDIT.md), the plan in
[PERFORMANCE-OPTIMIZATION-PLAN.md](PERFORMANCE-OPTIMIZATION-PLAN.md) and the rules that keep the
results in [PERFORMANCE-STANDARDS.md](PERFORMANCE-STANDARDS.md).

**Status:** deployed. Commit `af81e84` is on `main`; GitHub Actions CI passed and the Vercel
production deployment for that commit succeeded. Production results are below.

> **Update (design refactor, phase 1):** GSAP is now uninstalled. The Core Purpose section on
> `/about` was redesigned without scroll pinning, so no page loads an animation library. See
> [DESIGN-REFACTOR-PLAN.md](DESIGN-REFACTOR-PLAN.md).

## Results

All figures are lab measurements. The main comparison uses **Lighthouse 12.8.2** against `next start`
on the same machine before and after, three runs per route and form factor, medians reported. A
second set uses **Lighthouse 13.6.0** (the version PageSpeed Insights runs, with the Agentic
Browsing category), one run each. Test settings are in the audit.

### Production after deployment (yadkh.org, Lighthouse 13.6.0)

Run from this machine against the live site after the `af81e84` production deployment, so real
network and Vercel response times are included. Home page: three runs per form factor, median.
Other routes: one mobile run; desktop median of three.

| Route | Mobile Perf | Mobile LCP | Desktop Perf | Desktop LCP | A11y | BP | SEO | Agentic |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 100 (96, 100, 100) | 1.25 s | 99 (98, 100, 99) | 0.81 s | 100 | 100 | 100 | 3/3 |
| `/about` | 100 | 1.26 s | 100 (91, 100, 100) | 0.69 s | 100 | 100 | 100 | 3/3 |
| `/programs` | 99 | 1.81 s | 97 (93, 97, 100) | 1.10 s | 100 | 100 | 100 | 3/3 |
| `/impact` | 99 | 2.04 s | 100 (92, 100, 100) | 0.56 s | 100 | 100 | 100 | 3/3 |
| `/donate` | 91 | 3.47 s | 99 | 0.87 s | 100 | 100 | 100 | 3/3 |
| `/get-involved` | 99 | 1.83 s | 99 | 0.98 s | 100 | 100 | 100 | 3/3 |

Home page before (same tool, same machine, old code on production): mobile 81, desktop 97,
Accessibility 92/93, Agentic Browsing 1/2, mobile Speed Index 4.28 s, desktop CLS 0.011. After:
mobile 100, desktop 99, Accessibility 100, Agentic Browsing 3/3, mobile Speed Index 1.59 to 1.78 s
(4.1 s in one outlier run), desktop CLS 0.001. Best Practices is 100 in production, confirming
that the local 92/93 came only from the test build's Sentry address. Mobile TBT was 0 to 19 ms and
CLS 0 on every route.

The low single desktop runs (91 to 93) had a first paint near 1 s with server response under
230 ms; repeated runs of the same pages scored 97 to 100, so they are run-to-run noise from the
network, not the page.

### Before and after, Lighthouse 12.8.2, median of 3

| Route | Form | Perf | A11y | FCP | LCP | TBT | Speed Index | CLS | Weight |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | mobile | 77 → **87** | 92 → **100** | 1.85 → **1.51 s** | 5.55 → **4.05 s** | 50 → **8 ms** | 2.82 → **1.51 s** | 0 → 0 | 1,238 → **641 KB** |
| `/` | desktop | 96 → **99** | 92 → **100** | 0.64 → **0.42 s** | 1.30 → **0.84 s** | 0 → 0 | 0.89 → **0.42 s** | 0.011 → **0.001** | 1,405 → **809 KB** |
| `/about` | mobile | 77 → **93** | 92 → **100** | 1.69 → **1.21 s** | 5.84 → **3.22 s** | 90 → **8 ms** | 2.60 → **1.21 s** | 0 → 0 | 1,165 → **518 KB** |
| `/about` | desktop | 96 → **100** | 93 → **100** | 0.64 → **0.33 s** | 1.32 → **0.66 s** | 0 → 0 | 0.97 → **0.42 s** | 0.011 → **0.001** | 1,366 → **764 KB** |
| `/programs` | mobile | 78 → **92** | 91 → **100** | 1.69 → **1.21 s** | 5.45 → **3.38 s** | 37 → **8 ms** | 3.51 → **1.21 s** | 0 → 0 | 1,228 → **575 KB** |
| `/programs` | desktop | 97 → **100** | 91 → **100** | 0.59 → **0.33 s** | 1.27 → **0.65 s** | 0 → 0 | 0.91 → **0.33 s** | 0.011 → **0.001** | 1,333 → **681 KB** |
| `/impact` | mobile | 75 → **92** | 92 → **100** | 1.69 → **1.21 s** | 7.52 → **3.30 s** | 47 → **7 ms** | 2.72 → **1.21 s** | 0 → 0 | 1,184 → **532 KB** |
| `/impact` | desktop | 96 → **100** | 93 → **100** | 0.59 → **0.33 s** | 1.30 → **0.56 s** | 0 → 0 | 0.94 → **0.33 s** | 0.011 → **0.001** | 1,283 → **631 KB** |
| `/donate` | mobile | 79 → **93** | 90 → **100** | 1.70 → **1.20 s** | 5.36 → **3.22 s** | 20 → **6 ms** | 2.06 → **1.20 s** | 0 → 0 | 1,136 → **489 KB** |
| `/donate` | desktop | 98 → **100** | 90 → **100** | 0.60 → **0.33 s** | 1.10 → **0.69 s** | 0 → 0 | 0.68 → **0.33 s** | 0.011 → **0.001** | 1,197 → **550 KB** |
| `/get-involved` | mobile | 75 → **92** | 92 → **100** | 1.70 → **1.21 s** | 7.45 → **3.30 s** | 65 → **8 ms** | 2.73 → **1.21 s** | 0 → 0 | 1,145 → **493 KB** |
| `/get-involved` | desktop | 98 → **100** | 92 → **100** | 0.60 → **0.33 s** | 0.98 → **0.69 s** | 0 → 0 | 0.94 → **0.33 s** | 0.011 → **0.001** | 1,204 → **553 KB** |

SEO stayed at 100 on every route. Best Practices reads 93 in the "after" runs only because the local
test build points Sentry at a local address that the Content Security Policy blocks (two console
errors, and nothing else, in that audit). Production sends to `*.ingest.sentry.io`, which the policy
allows.

Across the six routes on mobile: Speed Index fell by 42 to 66%, Total Blocking Time by 70 to 91%,
LCP by 27 to 56% and page weight by 48 to 57%.

### JavaScript and main thread, home and About pages on mobile (one run each)

| Measure | `/` before | `/` after | `/about` before | `/about` after |
| --- | --- | --- | --- | --- |
| JavaScript fetched before the `load` event | 355 KB | **194 KB** | 360 KB | **197 KB** |
| JavaScript fetched after `load`, when idle (Sentry, Supabase) | 0 KB | 115 KB | 0 KB | 115 KB |
| Main-thread work (4× CPU slowdown) | 1,805 ms | **1,172 ms** | 1,937 ms | **711 ms** |
| Script evaluation ("bootup time") | 445 ms | **247 ms** | 576 ms | **236 ms** |

Removed from every page: GSAP, ScrollTrigger, `@gsap/react` and Lenis (GSAP returns only on `/about`
on wide screens, on demand), 438 KB of icon font, and the preloads of a below-the-fold photo and the
Khmer font. Startup JavaScript in the server HTML is now about 225 KB compressed, of which about
110 KB is the React and Next.js runtime.

### Lighthouse 13.6.0: production before, local build after (one run each)

| Metric | Desktop before (yadkh.org) | Desktop after | Mobile before (yadkh.org) | Mobile after |
| --- | --- | --- | --- | --- |
| Performance | 97 | **100** | 81 | **100** |
| Accessibility | 93 | **100** | 92 | **100** |
| Best Practices | 100 | 92 (local Sentry address, see above) | 100 | 92 (same) |
| SEO | 100 | 100 | 100 | 100 |
| Agentic Browsing | 1/2 | **3/3** | 1/2 | **3/3** |
| FCP | 0.51 s | **0.37 s** | 1.24 s | 1.36 s |
| LCP | 1.19 s | **0.37 s** | 4.66 s | **1.36 s** |
| TBT | 0 ms | 0 ms | 36 ms | **8 ms** |
| Speed Index | 1.13 s | **0.37 s** | 4.28 s | **1.36 s** |
| CLS | 0.011 | **0.001** | 0 | 0 |

Other routes with Lighthouse 13.6.0 after the changes: `/about` 100/100 (mobile/desktop),
`/donate` 93/100, `/impact` 91/99, `/programs` 90/100, `/get-involved` 87/100; Accessibility 100
and Agentic Browsing 3/3 on all of them. These runs used the build before the last change (the
Supabase client moved from "after hydration" to "after load"), so they slightly understate it.

Agentic Browsing has three scored checks here: the accessibility tree (fixed by naming the footer
links), layout shift, and `llms.txt` (now served, with links). The WebMCP checks do not apply to a
site without registered tools.

### Against the PageSpeed Insights screenshots

| Metric | Original desktop | Final desktop | Original mobile | Final mobile |
| --- | --- | --- | --- | --- |
| Performance | 87 | 100 | 92 | 100 |
| Accessibility | 93 | 100 | 92 | 100 |
| Best Practices | 100 | 100 expected (92 locally, see above) | 100 | 100 expected |
| SEO | 100 | 100 | 100 | 100 |
| Agentic Browsing | 1/2 | 3/3 | 1/2 | 3/3 |
| FCP | 0.5 s | 0.37 s | 1.1 s | 1.36 s |
| LCP | 1.3 s | 0.37 s | 1.1 s | 1.36 s |
| TBT | 240 ms | 0 ms | 190 ms | 8 ms |
| Speed Index | 1.3 s | 0.37 s | 6.1 s | 1.36 s |
| CLS | 0.012 | 0.001 | 0 | 0 |

"Final" is the local Lighthouse 13.6 run on the home page. The production runs above (mobile 100,
desktop 99, Best Practices 100) confirm it on the live site.

## What changed

### First paint is final

- `PageTransition` no longer fades the page on the first load. Client-side navigations still fade
  the new page in, now with the Web Animations API instead of GSAP.
- The reveal components (`RevealOnScroll`, `StaggerGroup`, `TextReveal`, `ImageRevealMask`,
  `AnimatedCounter`) share one IntersectionObserver (`src/shared/lib/animations/reveal.ts`) and CSS
  transitions. Only content that starts below the screen is hidden, and only when motion is
  welcome. Content already on screen, content without JavaScript and content under reduced motion
  is never hidden. The observer's area reaches above the screen, so a fast scroll or anchor jump
  past a section still reveals it. Component props are unchanged, so the roughly 60 calling files
  did not change.

### Animation and scrolling without libraries in the startup code

- Lenis smooth scrolling and the ScrollTrigger refresher are gone; scrolling is native.
  `lenis` and `@gsap/react` are uninstalled.
- The home hero's drift and the Our Story spine are CSS scroll-driven animations: no JavaScript
  runs while scrolling, and unsupported browsers show them at rest.
- The navbar's CTA pulse uses the Web Animations API; the magnetic hover sets the `translate`
  property, reading the button's position once per hover instead of on every mouse move.
- GSAP remains only for the pinned Core Purpose panels on `/about`. It is fetched on demand on
  screens of 768 px and wider with motion allowed. With reduced motion those screens now get the
  readable list layout instead of three overlapping panels.
- Unused `CommunityVoices`, `DonateHero` and `HorizontalScrollSection` were deleted.

### Fonts and icons

- The Material Symbols font is requested with only the 87 icons the site uses: about 16 KB instead
  of 454 KB. `src/shared/constants/material-icons.ts` holds the list, and a unit test fails when a
  component uses an icon missing from it. Icon names stored in the database fall back to a real
  icon.
- The icon stylesheet is added by a small inline script carrying the CSP nonce, so a third-party
  stylesheet no longer blocks the first paint. A `<noscript>` link covers visitors without
  JavaScript. Icons are a fixed 1 em square and stay invisible until the font arrives (at most
  3 seconds), which removed the desktop layout shift.
- The Khmer font is no longer preloaded on every page, and only the italic Playfair Display that the
  site uses is loaded.

### Startup JavaScript

- Sentry is fetched after the `load` event when the browser is idle, through a small wrapper
  (`src/lib/sentry-browser.ts`) that imports only the three functions used: 52 KB compressed,
  against 122 KB when it was part of the startup code. Errors raised before it starts are queued
  and reported once it does. The settings (no replay, no personal data, 10% tracing) are unchanged.
- The Supabase browser client (62 KB) loads the same way, after `load` when idle, inside
  `AuthProvider` for the signed-in navbar, and on click for sign-out. If it cannot load, the
  navigation shows its signed-out state instead of a placeholder forever.

### Images

- The home page no longer preloads a below-the-fold program photo; only the hero photo is a
  priority.
- Hero images use `preload` instead of the deprecated `priority`.
- Favicon and touch icon are small copies of the logo (about 4 KB and 16 KB instead of 44 KB).

### Accessibility, agents and search

- Footer Facebook and Telegram links have names; their icons are hidden from assistive technology.
- Small text that failed contrast now uses full-strength `on-surface-variant`, or the new
  `secondary-text` colour (#8a5600, about 5.5:1) instead of saffron #e08c00.
- Heading order fixed in the footer newsletter block and on `/programs`.
- Animated headings keep their sentence once, with real spaces, instead of a screen-reader copy plus
  unspaced words. Screen readers, search engines and browser agents now read the same text.
- `llms.txt` moved from `src/app` (where Next.js does not serve it, so it returned 404) to
  `public`, so `/llms.txt` now works. Its facts are unchanged; it gained links to the main pages,
  which the llms.txt format expects (Lighthouse's Agentic Browsing check fails a file without
  links).
- The structured data and member page titles use the organization's name from the brochures,
  "Youth Advancement for Development", instead of "Youth Action for Development".

### Smaller fixes found on the way

- `/services` showed the word "bunkbed" where an icon was meant; it now shows the bed icon.
- On phones the scrolled navbar is near-opaque instead of a live blur, which is costly to redraw
  while scrolling. Desktop keeps the blur.
- The impact map's repeating pulse stops under reduced motion.

## Files

New: `src/shared/lib/animations/reveal.ts`, `src/shared/lib/when-idle.ts`, `src/lib/sentry-browser.ts`,
`src/shared/constants/material-icons.ts`, `src/__tests__/material-icons.test.ts`,
`tests/performance-guards.spec.ts`, `public/assets/images/yad-icon-64.png`,
`public/assets/images/yad-apple-touch-180.png`, and the four `docs/PERFORMANCE-*.md` files.

Moved: `src/app/llms.txt` → `public/llms.txt`.

Deleted: `src/shared/lib/animations/lenis-provider.tsx`, `scroll-trigger-refresh.tsx`,
`src/features/Static/homepage/HeroCollage.tsx`, `CommunityVoices.tsx`,
`src/features/Entities/donations/components/DonateHero.tsx`,
`src/shared/components/animations/HorizontalScrollSection.tsx`.

Changed:

- Layouts and setup: `src/app/layout.tsx`, `src/app/(main)/layout.tsx`, `src/app/globals.css`,
  `src/instrumentation-client.ts`, `src/providers/AuthProvider.tsx`, `package.json`,
  `package-lock.json` (removes `lenis` and `@gsap/react`).
- Animation: `PageTransition`, `RevealOnScroll`, `StaggerGroup`, `TextReveal`, `ImageRevealMask`,
  `AnimatedCounter`, `src/shared/lib/animations/gsap-config.ts`, `useMagneticHover`, `Navbar`,
  `HomeHero`, `OurStory`, `CorePurpose`, `cambodia-impact-map.css`.
- Images: `ProgramCards`, `src/shared/constants/homepage.ts`, and the hero components for About,
  Programs, Get Involved, Services, Impact, Partners and Events.
- Accessibility and content: `Footer`, `NewsletterSignup`, `DormitoryProgram`, `SlumEducation`,
  `TeamMemberCard`, `DonationOptions`, `DonorCalculator`, `RadicalTransparency`, `VoicesOfImpact`,
  `CambodiaImpactMap`, `ProvinceStatsPanel`, `WaffleChart`, `EfficiencyBars`,
  `src/app/(main)/about/financials/page.tsx`, `services/page.tsx`, `partner/page.tsx`,
  `event/page.tsx`, and the three member profile `[slug]` pages.

## Verification

Run on the final code, on this machine (Node 26; CI uses Node 22):

| Check | Result |
| --- | --- |
| `npx next typegen`, `npm run typecheck` | Pass |
| `npm run lint` | 0 errors, 10 warnings (all present before this work) |
| `npm test` (Vitest) | 132 passed, including 3 new icon-list tests |
| `npm run build` | Pass |
| `npm run test:e2e` (Playwright, against the build) | 39 passed, 17 skipped (admin tests that need staff credentials), including the 5 new performance guards |
| Lighthouse 12.8.2, six routes × two form factors × three runs | Tables above |
| Lighthouse 13.6.0, six routes × two form factors, one run | Tables above |
| Icon check in the browser | All 87 listed icons render as glyphs; none falls back to text |
| Browser walk-through at 375 px and 1024 px | Home hero and drift, scroll reveals (also after a jump to the page bottom), Core Purpose pin on `/about`, Our Story spine, mobile menu with the deferred sign-in state, no console errors apart from the local Sentry address |

Scrolling: there is no longer any JavaScript on the scroll path of public pages apart from the
navbar's passive "scrolled" flag and the pinned Core Purpose section on `/about`; the remaining
scroll-linked effects run on the compositor. Frame timing during scrolling was not recorded with a
performance trace on a real low-end phone.

## Remaining limitations

- **PageSpeed Insights itself** was not run from this session; the production figures come from
  the same Lighthouse version run locally against yadkh.org. PageSpeed Insights tests from
  Google's servers, so its numbers will differ somewhat.
- **Mobile LCP under Lighthouse 12 is 3.2 to 4.1 s.** The same build scores LCP 1.2 to 1.4 s on
  `/` and `/about` under Lighthouse 13.6, and 3.2 to 4.1 s on the routes whose LCP is a hero photo.
  The pages paint in about 0.3 s on this machine; the simulated figure comes from Lighthouse
  counting every byte downloaded before LCP over a simulated 1.6 Mbps link (the 21 to 40 KB hero
  photo, about 190 KB of JavaScript, about 65 KB of fonts). The remaining JavaScript is mostly the
  React and Next.js runtime.
- **Pages render per request**, so responses are `no-store` and the back/forward cache cannot
  hold them. This is the cost of the nonce-based Content Security Policy and was kept deliberately.
- **Hero sticker entrance.** The home hero photos still pop in over 0.7 s after the first paint
  (by design). It no longer delays LCP, which is the headline.
- **Field data.** Real-visitor Core Web Vitals (PageSpeed Insights "field data", Sentry
  performance at 10% sampling) will show whether these lab gains hold on real phones in Cambodia.
- **Lighthouse CI** was not added; the performance guards in the Playwright suite and the budgets
  in the standards cover the regressions found here without a new dependency.
