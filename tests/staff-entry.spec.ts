import { expect, test } from "@playwright/test";

test("public desktop and phone navigation have no account entry points", async ({ page }) => {
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    if (width === 375) await page.getByRole("button", { name: "Toggle navigation menu" }).click();
    const nav = page.getByRole("navigation", { name: "Main navigation" });
    await expect(
      nav.locator('a[href^="/auth"], a[href^="/portal"], a[href="/login"], a[href^="/admin"]'),
    ).toHaveCount(0);
    await expect(nav.getByRole("button", { name: /my account/i })).toHaveCount(0);
    await expect(
      nav.getByRole("link", { name: "Fund a Future" }).filter({ visible: true }),
    ).toBeVisible();
  }
});

test("only the staff entry renders a sign-in form", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("heading", { name: "Staff sign in" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Register", exact: true })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /google/i })).toHaveCount(0);
  await page.goto("/loing");
  await expect(page).toHaveURL(/\/login$/);
  await page.goto("/auth/login");
  await expect(page).toHaveURL(/\/login$/);
  for (const path of [
    "/auth/register",
    "/portal",
    "/portal/dashboard",
    "/portal/bookings",
    "/portal/donations",
    "/portal/volunteer",
  ]) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/$/);
  }
});
