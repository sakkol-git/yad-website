# Performance audit

Audit of the public site before the optimization work of 29 November 2026. Fixes and results are in
[PERFORMANCE-OPTIMIZATION-REPORT.md](PERFORMANCE-OPTIMIZATION-REPORT.md); the rules that keep them
in place are in [PERFORMANCE-STANDARDS.md](PERFORMANCE-STANDARDS.md).

## Evidence and test conditions

All figures are **lab** results (Lighthouse), not field data from real visitors. Lighthouse's mobile
preset simulates a mid-range phone on a slow 4G connection (150 ms round trip, 1.6 Mbps, 4× CPU
slowdown), so its timings are estimates built from a trace, not stopwatch measurements.

| Source | Where | Runs |
| --- | --- | --- |
| PageSpeed Insights screenshots supplied by the owner | yadkh.org, Google's servers | 1 per form factor |
| Lighthouse 12.8.2 CLI, Chrome 158 headless | yadkh.org (production, commit `88df94b`) | 3 per form factor, median |
| Lighthouse 12.8.2 CLI, Chrome 158 headless | `next start` on this machine, same commit | 3 per route and form factor, median |

The local runs used the CI placeholder settings with Supabase pointed at a stub that returns empty
lists (so member cards and other database content are absent) and a local-only Sentry address.
Without the stub, every request waited about 7 seconds for database retries, which would have hidden
the frontend's own behaviour.

### Supplied PageSpeed Insights baseline

| Metric | Desktop | Mobile |
| --- | ---: | ---: |
| Performance | 87 | 92 |
| Accessibility | 93 | 92 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| Agentic Browsing | 1/2 | 1/2 |
| First Contentful Paint | 0.5 s | 1.1 s |
| Largest Contentful Paint | 1.3 s | 1.1 s |
| Total Blocking Time | 240 ms | 190 ms |
| Speed Index | 1.3 s | 6.1 s |
| Cumulative Layout Shift | 0.012 | 0 |

### Fresh baseline, production (yadkh.org, home page, median of 3)

| Metric | Desktop | Mobile |
| --- | ---: | ---: |
| Performance | 95 | 75 |
| Accessibility | 92 | 92 |
| Best Practices / SEO | 100 / 100 | 100 / 100 |
| FCP | 0.91 s | 2.19 s |
| LCP | 1.29 s | 5.27 s |
| TBT | 0 ms | 74 ms |
| Speed Index | 1.27 s | 4.86 s |
| CLS | 0.011 | 0 |
| Page weight | 1,368 KB | 1,221 KB |

The fresh mobile score (75) is lower than the supplied one (92). Lighthouse versions, test location
and the home page itself (new member cards and impact content since the screenshots) differ, so the
comparisons in the report use the fresh runs.

### Fresh baseline, local production build (median of 3)

| Route | Form factor | Perf | A11y | FCP | LCP | TBT | SI | CLS | Weight |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | mobile | 77 | 92 | 1.85 s | 5.55 s | 50 ms | 2.82 s | 0 | 1,238 KB |
| `/` | desktop | 96 | 92 | 0.64 s | 1.30 s | 0 ms | 0.89 s | 0.011 | 1,405 KB |
| `/about` | mobile | 77 | 92 | 1.69 s | 5.84 s | 90 ms | 2.60 s | 0 | 1,165 KB |
| `/about` | desktop | 96 | 93 | 0.64 s | 1.32 s | 0 ms | 0.97 s | 0.011 | 1,366 KB |
| `/programs` | mobile | 78 | 91 | 1.69 s | 5.45 s | 37 ms | 3.51 s | 0 | 1,228 KB |
| `/programs` | desktop | 97 | 91 | 0.59 s | 1.27 s | 0 ms | 0.91 s | 0.011 | 1,333 KB |
| `/impact` | mobile | 75 | 92 | 1.69 s | 7.52 s | 47 ms | 2.72 s | 0 | 1,184 KB |
| `/impact` | desktop | 96 | 93 | 0.59 s | 1.30 s | 0 ms | 0.94 s | 0.011 | 1,283 KB |
| `/donate` | mobile | 79 | 90 | 1.70 s | 5.36 s | 20 ms | 2.06 s | 0 | 1,136 KB |
| `/donate` | desktop | 98 | 90 | 0.60 s | 1.10 s | 0 ms | 0.68 s | 0.011 | 1,197 KB |
| `/get-involved` | mobile | 75 | 92 | 1.70 s | 7.45 s | 65 ms | 2.73 s | 0 | 1,145 KB |
| `/get-involved` | desktop | 98 | 92 | 0.60 s | 0.98 s | 0 ms | 0.94 s | 0.011 | 1,204 KB |

Every route showed the same pattern: mobile LCP of 5 to 7.5 seconds with an LCP **render delay** of
85 to 90%, the same CLS of 0.011 on desktop and the same accessibility failures in the shared
navigation and footer. The causes are therefore in shared code.

## Architecture relevant to performance

- Next.js 16.4 App Router with Turbopack, React 19, Tailwind CSS 4, deployed on Vercel (`sin1`).
- Every public page renders per request: the strict nonce-based Content Security Policy in
  `src/proxy.ts` needs a fresh nonce for each response. Public data reads are cached
  (`src/server/public-data.ts`), and measured time to first byte on production was 26 to 40 ms, so
  dynamic rendering is not a bottleneck. Moving to static pages would require weakening the script
  policy and was ruled out.
- The public layout (`src/app/(main)/layout.tsx`) wrapped every page in Lenis smooth scrolling, a
  GSAP ScrollTrigger refresher and a GSAP page transition. The root layout loads three Google fonts
  through `next/font` and the Material Symbols icon font from Google Fonts.

## Confirmed bottlenecks

Each finding names the evidence. "Confirmed" means a trace or audit showed it; nothing below is an
assumption.

### 1. The whole page faded out and back in after JavaScript loaded (LCP, Speed Index)

- **Source:** `src/shared/components/layout/PageTransition.tsx` ran
  `gsap.fromTo(el, { opacity: 0, y: 16 }, …)` on mount, including the first page load.
- **Evidence:** the LCP element on mobile was the home page heading (text, no download), yet LCP was
  5.2 to 5.6 s with 87 to 90% "render delay". The page was painted, then hidden once React hydrated,
  then shown again; Chrome reports LCP at the second paint.
- **Impact:** every public route; the main cause of slow mobile LCP and the high mobile Speed Index.

### 2. Scroll reveals hid content that was already on screen (LCP, Speed Index, CLS risk)

- **Source:** `RevealOnScroll`, `TextReveal`, `StaggerGroup`, `ImageRevealMask` and
  `AnimatedCounter` all used GSAP `fromTo` with ScrollTrigger. On hydration GSAP applied the "from"
  state (opacity 0) to every instance, including page heroes already visible, then animated them
  back.
- **Evidence:** the `/about` desktop LCP image finished downloading at about 130 ms but painted at
  1.3 s (90% render delay).

### 3. Animation and scrolling libraries in every page's startup JavaScript (TBT, scrolling)

- **Source:** `gsap`, `gsap/ScrollTrigger`, `@gsap/react` and `lenis` were imported by the public
  layout, the navbar (CTA pulse and magnetic hover) and the shared reveal components.
- **Evidence:** bundle inspection of the production chunks; Lenis also ran a per-frame GSAP ticker
  and took over wheel scrolling with a 1.4 s easing curve, the likely source of the reported "laggy"
  scrolling on desktop.

### 4. A 454 KB icon font, loaded by a render-blocking third-party stylesheet (FCP, LCP, weight)

- **Source:** `src/app/layout.tsx` linked the full Material Symbols Outlined font from
  fonts.googleapis.com.
- **Evidence:** network log — 454 KB font requested at "VeryHigh" priority on every page; the
  stylesheet itself needed a new connection to a second origin before first paint (237 ms locally).
  The site uses 87 of the font's 3,000+ icons. With `display=swap`, icon names such as
  `expand_more` showed as text first.

### 5. Navbar icon names caused a layout shift (CLS 0.011 on every desktop route)

- **Source:** desktop navigation in `Navbar.tsx`.
- **Evidence:** Lighthouse "layout shifts" pointed at `div.hidden.lg:flex` in the navigation; the
  `expand_more` text was wider than the icon that replaced it.

### 6. Sentry and Supabase in startup JavaScript (unused JavaScript, TBT)

- **Source:** `src/instrumentation-client.ts` initialised Sentry before hydration (about 122 KB
  compressed, 55% unused at load); `AuthProvider` and `Navbar` created the Supabase browser client
  on every public page (about 62 KB compressed, 82% unused).
- **Evidence:** Lighthouse "Reduce unused JavaScript" listed exactly these two chunks.

### 7. Smaller delivery issues

- A below-the-fold program image on the home page was preloaded with `priority`, competing with the
  hero.
- The favicon and touch icon were the 208 × 210, 44 KB logo PNG.
- Two fonts were preloaded although they rarely matter for the first view: the Khmer face of
  Kantumruy Pro (56 KB) and the upright Playfair Display, which no element uses.
- Deprecated `priority` on `next/image` in eight components.

## Accessibility findings

| Audit | Element | Cause |
| --- | --- | --- |
| Links must have discernible text | Footer Facebook and Telegram icon links | Icon only, no label |
| Color contrast | Member card role labels, impact and financial captions (`text-on-surface-variant/70`, `/60`, `/50`) | About 4:1 on cream; 4.5:1 needed |
| Color contrast | Footer "View on Google Maps" (`text-secondary`, #e08c00) | 2.44:1 on cream |
| Heading order | Footer "Join Our Movement" `h3` after the page `h1`; `/programs` `h4` labels before the section `h2` | Skipped levels |

The "accessibility tree is not well-formed" note behind the Agentic Browsing result was traced to
`TextReveal` headings: each heading contained a screen-reader copy of its text plus word spans with no
spaces between them, so tools reading the DOM saw text such as
"Youth Advancement for developmentYouthAdvancementfordevelopment".

## Other defects found during the audit

- `/services` showed the literal word "bunkbed": there is no Material Symbols icon with that name.
- Structured data in the root layout and the member profile titles used the wrong organization name
  ("Youth Action for Development"); the brochures name it Youth Advancement for Development.
- `CorePurpose` on `/about` stacked its three panels on top of each other on desktop when reduced
  motion was requested.
- `CommunityVoices`, `DonateHero` and `HorizontalScrollSection` were not used anywhere.

## Not changed, with reasons

- **Dynamic rendering.** Required by the nonce-based CSP; production TTFB was already 26 to 40 ms.
- **Back/forward cache.** Blocked by `Cache-Control: no-store` on per-request pages; same cause.
- **React and Next.js runtime (about 110 KB compressed).** The framework floor for an App Router
  site.
- **"Legacy JavaScript" (14 KB).** Polyfills Next.js includes for its supported browsers.
