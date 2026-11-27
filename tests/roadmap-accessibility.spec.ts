import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 320, height: 720 }, contextOptions: { reducedMotion: "reduce" } });

for (const route of ["/privacy", "/terms"]) {
  test(`${route} keeps the reading column aligned and inside the viewport`, async ({
    page,
  }, testInfo) => {
    for (const width of [320, 768, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const heading = page.getByRole("heading", { level: 1 });
      const firstParagraph = page.locator("main section p").first();
      await expect(heading).toBeVisible();
      await expect
        .poll(async () => {
          const [title, paragraph] = await Promise.all([
            heading.boundingBox(),
            firstParagraph.boundingBox(),
          ]);
          return (
            !!title &&
            !!paragraph &&
            Math.abs(title.x - paragraph.x) < 2 &&
            paragraph.x >= 0 &&
            paragraph.x + paragraph.width <= width
          );
        })
        .toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await testInfo.attach(`${route.slice(1)}-${width}px`, {
        body: await page.screenshot({ animations: "disabled" }),
        contentType: "image/png",
      });
    }
  });
}

test("impact location data can be opened and read without the map", async ({ page }) => {
  await page.goto("/impact");
  const disclosure = page
    .locator("summary:visible")
    .filter({ hasText: "View location data as a table" });
  const table = page.getByRole("table", { name: "YAD Cambodia impact locations" });
  await expect(table).toHaveCount(0);
  await disclosure.focus();
  await page.keyboard.press("Enter");
  await expect(table.getByRole("columnheader", { name: "Students reached" })).toBeVisible();
  expect(await table.getByRole("rowheader").count()).toBeGreaterThan(0);
  // Scroll-linked entrances start offset to the side, so wait for the page to settle.
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

for (const route of ["/auth/login", "/auth/register", "/payment/success"]) {
  test(`${route} has a keyboard skip destination`, async ({ page }) => {
    await page.goto(route);
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#main-content:visible")).toBeFocused();
  });
}

test("signed-out portal visitors reach login with their entry route", async ({ page }) => {
  await page.goto("/portal/bookings");
  await expect(page).toHaveURL(/\/auth\/login\?/);
  expect(new URL(page.url()).searchParams.get("redirectedFrom")).toBe("/portal/bookings");
  await expect(page.getByRole("textbox", { name: /email/i })).toBeVisible();
});

test("donation presets show selection independently of color at 320px", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/donate/flow?amount=50");
  const preset = page.getByRole("button", { name: "$50", exact: true });
  const alternative = page.getByRole("button", { name: "$100", exact: true });
  await expect(preset).toHaveAttribute("aria-pressed", "true");
  await expect(preset.locator("svg")).toBeVisible();
  await alternative.focus();
  await page.keyboard.press("Space");
  await expect(alternative).toHaveAttribute("aria-pressed", "true");
  await expect(alternative.locator("svg")).toBeVisible();
  await expect(preset).toHaveAttribute("aria-pressed", "false");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
