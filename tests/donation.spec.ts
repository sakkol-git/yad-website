import { expect, test } from "@playwright/test";

for (const path of [
  "/donate",
  "/donate/flow?amount=150",
  "/donate/review",
  "/payment?type=donation",
  "/payment/local?type=donation",
  "/payment/stripe?type=donation",
]) {
  test(`direct donation page from ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveURL(/\/donate$/);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { name: "Donate to YAD" })).toBeVisible();
    const qr = main.getByAltText("YAD ACLEDA Bank donation QR code, merchant ID 24482224");
    await expect(qr).toBeVisible();
    await expect(qr).toHaveJSProperty("naturalWidth", 398);
    await expect(main.getByRole("link", { name: "Save QR image" })).toHaveAttribute(
      "href",
      "/assets/images/Bank-image-qr.jpg",
    );
    await expect(main.locator("form, iframe")).toHaveCount(0);
  });
}
