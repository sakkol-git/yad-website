import { expect, test } from "@playwright/test";

for (const route of [
  "/donate",
  "/apply",
  "/contact",
  "/get-involved/volunteer",
  "/login",
  "/newsletter",
  "/report",
  "/privacy",
  "/terms",
  "/payment/success",
  "/missing-phase-four-page",
]) {
  test(`${route} has one readable heading and fits calm layouts`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);
    await expect(page.locator("h1:visible")).toHaveCount(1);
    for (const width of [375, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBe(width);
    }
  });
}

test("application controls retain their names, required validation and keyboard focus", async ({
  page,
}) => {
  await page.goto("/apply");
  const form = page.locator("main form");
  expect(
    await form
      .locator("input, select, textarea")
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("name"))),
  ).toEqual(["website", "firstName", "lastName", "email", "phone", "educationLevel", "essay"]);
  await form.getByRole("button", { name: /submit/i }).click();
  await expect(page.getByLabel("First Name")).toBeFocused();
});

test("a missing newsletter link exposes recovery text", async ({ page }) => {
  await page.goto("/newsletter");
  await expect(page.getByText("Please use the link from your email.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Confirm my subscription" })).toHaveCount(0);
});
