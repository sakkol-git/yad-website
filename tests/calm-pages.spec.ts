import { expect, test } from "@playwright/test";

for (const route of [
  "/donate",
  "/apply",
  "/contact",
  "/get-involved/volunteer",
  "/auth/login",
  "/auth/register",
  "/auth/forgot-password",
  "/auth/reset-password",
  "/newsletter",
  "/about/financials",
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

test("account validation stays on the form without submitting invalid credentials", async ({
  page,
}) => {
  await page.goto("/auth/login");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page.getByLabel("Email address", { exact: true })).toBeFocused();
  await expect(page.getByLabel("Email address", { exact: true })).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(page).toHaveURL(/\/auth\/login$/);
});

test("missing reset and newsletter credentials expose recovery text", async ({ page }) => {
  await page.goto("/auth/reset-password");
  await expect(page.getByRole("link", { name: "Request a new one" })).toHaveAttribute(
    "href",
    "/auth/forgot-password",
  );
  await expect(page.locator("input[type=password]")).toHaveCount(0);
  await page.goto("/newsletter");
  await expect(page.getByText("Please use the link from your email.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Confirm my subscription" })).toHaveCount(0);
});
