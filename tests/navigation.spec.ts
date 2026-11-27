import { test, expect } from "@playwright/test";

test("the homepage footer offers a working contact route", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/YAD Cambodia/);
  const contactLink = page.getByRole("contentinfo").getByRole("link", { name: "Contact Us", exact: true }).last();
  await expect(contactLink).toHaveAttribute("href", "/contact");
  await contactLink.click();
  await expect(page).toHaveURL(/\/contact$/);
});

test("homepage program discovery opens the programs overview", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Explore our programs", exact: true }).click();
  await expect(page).toHaveURL(/\/programs$/);
});

for (const program of ["dltc", "community-schools", "porridge-for-hope"]) {
  test(`${program} keeps its heading inside the reading column`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/programs/${program}`);
      const heading = page.getByRole("heading", { level: 1 });
      await expect(heading).toBeVisible();
      await expect.poll(async () => {
        const box = await heading.boundingBox();
        return !!box && box.x > 0 && box.x + box.width <= width;
      }).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
  });
}
