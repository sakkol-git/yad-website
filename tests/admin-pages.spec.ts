import { expect, test, type Page } from "@playwright/test";

/**
 * Staff portal checks from docs/ADMIN_UI.md. They need a test staff account:
 *   E2E_STAFF_EMAIL=… E2E_STAFF_PASSWORD=… npm run test:e2e -- admin-pages
 * Run once with an administrator and once with a manager; pages a manager cannot open are skipped.
 */
const email = process.env.E2E_STAFF_EMAIL;
const password = process.env.E2E_STAFF_PASSWORD;

const PAGES: [route: string, title: string][] = [
  ["/admin/dashboard", "Dashboard"],
  ["/admin/events", "Events"],
  ["/admin/programs", "Programs"],
  ["/admin/applications", "Applications"],
  ["/admin/reports", "Reports"],
  ["/admin/donors", "Donors"],
  ["/admin/members", "Members"],
  ["/admin/partners", "Partners"],
  ["/admin/volunteers", "Volunteers"],
  ["/admin/inquiries", "Inquiries"],
  ["/admin/users", "Users"],
  ["/admin/donations", "Donations"],
  ["/admin/bookings", "Bookings"],
  ["/admin/homestays", "Homestays"],
  ["/admin/audit", "Audit log"],
];

async function signIn(page: Page) {
  await page.goto("/auth/login");
  await page.locator('input[type="email"]').fill(email!);
  await page.locator('input[type="password"]').fill(password!);
  await page.locator('button[type="submit"]').click();
  await page.waitForURL(/\/(admin|portal)\//);
}

test.describe("staff portal standard", () => {
  test.skip(
    !email || !password,
    "Set E2E_STAFF_EMAIL and E2E_STAFF_PASSWORD for a test staff account.",
  );
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test.beforeEach(async ({ page }) => {
    await signIn(page);
  });

  for (const [route, title] of PAGES) {
    test(`${route} keeps to the page standard`, async ({ page }, testInfo) => {
      for (const width of [1440, 390]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(route);
        test.skip(!page.url().includes(route), `${route} is for administrators only`);

        const heading = page.getByRole("heading", { level: 1 });
        await expect(heading).toHaveCount(1);
        await expect(heading).toHaveText(title);
        await expect(page).toHaveTitle(new RegExp(`^${title} \\| YAD staff`));

        // No horizontal page scroll; tables scroll inside their own region.
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
          width,
        );

        const problems = await page.evaluate(() => {
          const main = document.querySelector("main");
          const found: string[] = [];
          for (const el of Array.from(
            main?.querySelectorAll<HTMLElement>("button, a[href]") ?? [],
          )) {
            const name = el.getAttribute("aria-label") || el.textContent?.trim();
            if (!name) found.push(`unnamed control: ${el.outerHTML.slice(0, 80)}`);
          }
          for (const el of Array.from(main?.querySelectorAll<HTMLElement>("*") ?? [])) {
            if (getComputedStyle(el).textTransform === "uppercase" && el.textContent?.trim()) {
              found.push(`all-caps text: ${el.textContent.trim().slice(0, 40)}`);
            }
          }
          return found;
        });
        expect(problems).toEqual([]);

        await testInfo.attach(`${route.replaceAll("/", "_")}-${width}`, {
          body: await page.screenshot({ fullPage: true, animations: "disabled" }),
          contentType: "image/png",
        });
      }
    });
  }

  test("create dialogs open from the page header and close with Escape", async ({ page }) => {
    await page.goto("/admin/partners");
    await page.getByRole("link", { name: "Add partner" }).first().click();
    const dialog = page.getByRole("dialog", { name: "Add partner" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByLabel("Organisation name")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page).not.toHaveURL(/new=1/);
  });

  test("an empty required field is reported and focused", async ({ page }) => {
    await page.goto("/admin/partners?new=1");
    const dialog = page.getByRole("dialog", { name: "Add partner" });
    await dialog.getByRole("button", { name: "Add partner" }).click();
    await expect(dialog.getByRole("alert")).toContainText("Fix this field to save");
    await expect(dialog.getByLabel("Organisation name")).toBeFocused();
  });
});
