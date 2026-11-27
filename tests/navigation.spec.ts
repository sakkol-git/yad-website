import { test, expect } from "@playwright/test";

test("the homepage footer offers a working contact route", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/YAD Cambodia/);
  const contactLink = page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Contact Us", exact: true })
    .last();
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
      await expect
        .poll(async () => {
          const box = await heading.boundingBox();
          return !!box && box.x > 0 && box.x + box.width <= width;
        })
        .toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
  });
}

test("wide desktops retain the homepage content cap", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto("/");
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toBeVisible();
  const container = heading.locator(
    "xpath=ancestor::div[contains(@class, 'max-w-container-max')][1]",
  );
  await expect(container).toHaveCSS("max-width", "1280px");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1920);
});

test("phone navigation hides collapsed links and restores focus after Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/get-involved");
  const toggle = page.getByRole("button", { name: "Toggle navigation menu" });
  await toggle.click();
  const drawer = page.getByRole("dialog", { name: "Site navigation" });
  await expect(drawer.getByRole("link", { name: "Core Programs" })).toHaveCount(0);
  await drawer.getByRole("button", { name: "Our Work" }).click();
  await expect(drawer.getByRole("link", { name: "Core Programs" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(drawer).toHaveCount(0);
  await expect(toggle).toBeFocused();
});
