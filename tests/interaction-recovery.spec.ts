import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 320, height: 640 } });

test("contact validation focuses the first error and preserves a valid field", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Last Name").fill("Visitor");
  await page.getByRole("button", { name: "Send Message" }).click();

  const firstName = page.getByLabel("First Name");
  await expect(firstName).toBeFocused();
  await expect(firstName).toHaveAccessibleDescription("First name is required");
  await expect(page.getByRole("textbox", { name: "Email Address *", exact: true })).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(page.getByLabel("Last Name")).toHaveValue("Visitor");
});

test("offline notice appears and clears without losing typed values", async ({ page, context }) => {
  await page.goto("/contact");
  await page.getByLabel("First Name").fill("Visitor");
  await context.setOffline(true);
  const notice = page.getByRole("alert").filter({ hasText: "Reconnect before submitting" });
  await expect(notice).toBeVisible();
  await context.setOffline(false);
  await expect(notice).toHaveCount(0);
  await expect(page.getByLabel("First Name")).toHaveValue("Visitor");
});

test("the first keyboard focus remains visible in forced colors", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/get-involved");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to main content" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toHaveCSS("outline-style", "solid");
  await expect(skipLink).toHaveCSS("outline-width", "2px");
});

test("visitors are not asked for cookie permission", async ({ page, context }) => {
  await page.goto("/donate");
  await expect(page.getByRole("heading", { name: "Donate to YAD" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Decline Optional" })).toHaveCount(0);
  await expect(page.getByText("Cookie preferences")).toHaveCount(0);
  expect((await context.cookies()).map((cookie) => cookie.name)).not.toContain(
    "yad-cookie-consent",
  );
});
