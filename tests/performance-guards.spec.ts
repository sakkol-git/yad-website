import { expect, test, type Page } from "@playwright/test";

/*
 * Guards for the fixes in docs/PERFORMANCE-OPTIMIZATION-REPORT.md. Each one protects a measured
 * improvement that a small, innocent-looking change could undo.
 */

const HIDDEN_REVEALS =
  '[data-reveal="hidden"],[data-reveal-group="hidden"],[data-reveal-text="hidden"],[data-reveal-mask="hidden"]';

/** Text of the JavaScript files the server-rendered page asks for before any interaction. */
async function startupScripts(page: Page, path: string) {
  const response = await page.request.get(path);
  const html = await response.text();
  const sources = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(([, src]) => src);
  return Promise.all(
    sources.map(async (src) => ({ src, body: await (await page.request.get(src)).text() })),
  );
}

test("the server-rendered page is not hidden again when JavaScript starts", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toHaveCSS("opacity", "1");
  // No fade on the page wrapper for the first load (only on later client-side navigations).
  const wrapperAnimations = await page
    .locator("#main-content > div")
    .first()
    .evaluate((el) => el.getAnimations().length);
  expect(wrapperAnimations).toBe(0);
});

test("startup JavaScript leaves out the libraries that load later", async ({ page }) => {
  for (const path of ["/", "/about"]) {
    const scripts = await startupScripts(page, path);
    expect(scripts.length).toBeGreaterThan(0);
    for (const { src, body } of scripts) {
      expect(body, `${path}: GSAP in ${src}`).not.toContain("GreenSock");
      expect(body, `${path}: Lenis in ${src}`).not.toContain("lenis-smooth");
      expect(body, `${path}: Sentry SDK in ${src}`).not.toContain("sentry.javascript");
      expect(body, `${path}: Supabase client in ${src}`).not.toContain("GoTrueClient");
    }
  }
});

test("the icon font is a subset and does not block the first paint", async ({ page }) => {
  const html = await (await page.request.get("/")).text();
  const head = html.slice(0, html.indexOf("</head>"));
  const blocking = [...head.matchAll(/<link[^>]+rel="stylesheet"[^>]*>/g)]
    .map(([tag]) => tag)
    .filter((tag) => tag.includes("fonts.googleapis.com"));
  // The only direct stylesheet link is the <noscript> fallback.
  expect(blocking.every((tag) => head.includes(`<noscript>${tag}`))).toBe(true);

  await page.goto("/");
  const href = await page
    .locator('link[rel="stylesheet"][href*="Material+Symbols"]')
    .first()
    .getAttribute("href");
  expect(href).toContain("icon_names=");
  await expect(page.locator("html")).not.toHaveAttribute("data-icons", "loading", {
    timeout: 5000,
  });
});

test("content scrolled past is never left hidden", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  // A jump to the bottom, as the End key or an anchor link does, skips every reveal threshold.
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(page.locator(HIDDEN_REVEALS)).toHaveCount(0);
});

test("nothing is hidden for an entrance when reduced motion is requested", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await expect(page.locator(HIDDEN_REVEALS)).toHaveCount(0);
  const below = page.getByRole("heading", { name: "Invest in Potential" });
  await expect(below).toHaveCSS("opacity", "1");
});
