import { expect, test, type Page } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 }, contextOptions: { reducedMotion: "reduce" } });

/**
 * While the page streams in, the old hidden copy and the new one briefly coexist.
 * Waiting for a single main region avoids asserting during that swap.
 */
async function gotoSettled(page: Page, path: string) {
  await page.goto(path);
  await expect(page.locator("#main-content:visible")).toHaveCount(1);
  await expect(page.locator("#main-content")).toHaveCount(1);
}

test("unknown payment has a neutral status", async ({ page }) => {
  await page.goto("/payment/success");
  await expect(page.getByRole("heading", { name: "Payment status unavailable" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Copy donation page link" })).toHaveCount(0);
});

test("homestay request form asks for dates and no card details", async ({ page }) => {
  await gotoSettled(page, "/services/homestay");
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.getByRole("heading", { level: 1, name: "Our Services" })).toBeVisible();
  await page.getByRole("link", { name: "Request a stay", exact: true }).click();
  await expect(page).toHaveURL(/#booking-section$/);
  await expect(page.getByRole("button", { name: "Send request" })).toBeVisible();
  await expect(page.getByLabel("Check-in date")).toBeVisible();
  await expect(page.getByPlaceholder("0000 0000 0000 0000")).toHaveCount(0);
});

test("donation form rejects amounts outside the displayed bounds", async ({ page }) => {
  await page.goto("/donate/flow");
  const amount = page.getByRole("spinbutton", { name: "Custom Amount" });
  for (const [value, valid] of [
    ["0", false],
    ["1.01", true],
    ["100000", true],
    ["100001", false],
  ] as const) {
    await amount.fill(value);
    expect(await amount.evaluate((input: HTMLInputElement) => input.validity.valid)).toBe(valid);
  }
});

test("navigation heading preserves words for assistive technology", async ({ page }) => {
  await page.goto("/get-involved");
  await expect(
    page.getByRole("heading", { level: 1, name: "Get involved with YAD" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Explore ways to help" })).toHaveAttribute(
    "href",
    "#pathways",
  );
});

for (const route of ["/about", "/impact", "/about/financials"]) {
  test(`${route} stays inside a phone viewport`, async ({ page }) => {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  });
}

test("legacy review returns to details and a preset gift carries into the form", async ({
  page,
}) => {
  await page.goto("/donate/review");
  await expect(page).toHaveURL(/\/donate\/flow$/);
  await page.goto("/donate/flow?amount=150");
  await expect(page.getByRole("spinbutton", { name: "Custom Amount" })).toHaveValue("150");
});

test("skip link moves keyboard focus to the public content", async ({ page }) => {
  await gotoSettled(page, "/get-involved");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content:visible")).toBeFocused();
});

test("homestay and program discovery fit a narrow phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const route of ["/", "/services"]) {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  }
});
