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

test("impact figures identify their brochure source", async ({ page }) => {
  await page.goto("/impact");
  await expect(
    page.locator("main:visible").getByText(/YAD’s brochure describes housing/),
  ).toBeVisible();
  await expect(page.getByRole("table", { name: "YAD Cambodia impact locations" })).toHaveCount(0);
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

test("about stays within the viewport across responsive layout changes", async ({ page }) => {
  await page.goto("/about");
  for (const width of [390, 1280, 768, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    await expect(page.locator("main:visible").getByRole("heading", { level: 1 })).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});
