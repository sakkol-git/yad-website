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

test("offline notice and consent controls coexist without losing typed values", async ({
  page,
  context,
}) => {
  await page.goto("/contact");
  await page.getByLabel("First Name").fill("Visitor");
  const decline = page.getByRole("button", { name: "Decline Optional" });
  await expect(decline).toBeVisible();
  await context.setOffline(true);
  const notice = page.getByRole("alert").filter({ hasText: "Reconnect before submitting" });
  await expect(notice).toBeVisible();
  await decline.click();
  await expect(decline).toHaveCount(0);
  await context.setOffline(false);
  await expect(notice).toHaveCount(0);
  await expect(page.getByLabel("First Name")).toHaveValue("Visitor");
});
