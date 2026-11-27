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

test("the first keyboard focus remains visible in forced colors", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/get-involved");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to main content" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toHaveCSS("outline-style", "solid");
  await expect(skipLink).toHaveCSS("outline-width", "2px");
});

test("donation details show a formatted total and link to financial reporting", async ({
  page,
}) => {
  await page.goto("/donate/flow?amount=150");
  await expect(page.getByRole("heading", { name: "Donation details" })).toBeVisible();
  await expect(page.getByRole("main").getByText("$150.00 USD", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Read our financial reports" })).toHaveAttribute(
    "href",
    "/about/financials",
  );
  await expect(page.getByText("Fund Allocation", { exact: true })).toHaveCount(0);
});

test("a saved consent choice is honored in the initial checkout response", async ({
  page,
  request,
}) => {
  const response = await request.get("/donate/flow");
  expect(await response.text()).toContain("Decline Optional");

  await page.goto("/donate/flow");
  await page.getByRole("button", { name: "Decline Optional" }).click();
  await expect(page.getByRole("button", { name: "Decline Optional" })).toHaveCount(0);
  const returning = await page.request.get("/donate/flow");
  expect(await returning.text()).not.toContain("Decline Optional");
});
