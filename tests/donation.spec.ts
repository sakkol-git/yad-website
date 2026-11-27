import { test, expect } from "@playwright/test";

test("Donation flow requires inputs", async ({ page }) => {
  await page.goto("/donate/flow");

  // Submit button should be disabled initially or validation should prevent it
  const submitButton = page.locator('button[type="submit"]').first();
  await expect(submitButton).toBeDisabled();

  // Checking that email input exists
  const emailInput = page.locator('input[type="email"]').first();
  await expect(emailInput).toBeVisible();
});

test("checkout keeps exit and support links in a dedicated shell", async ({ page }) => {
  await page.goto("/donate/flow");
  await expect(
    page.getByRole("banner").getByRole("link", { name: "Back to donations" }),
  ).toHaveAttribute("href", "/donate");
  await expect(
    page.getByRole("contentinfo").getByRole("link", { name: "Contact" }),
  ).toHaveAttribute("href", "/contact");
  await expect(
    page.getByRole("main").getByRole("heading", { name: "Donation details" }),
  ).toBeVisible();
});
