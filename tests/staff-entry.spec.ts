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
  await expect(page.getByRole("button", { name: "Continue with Google" })).toBeVisible();
  await expect(page.locator("main input")).toHaveCount(0);
  await page.goto("/loing");
  await expect(page).toHaveURL(/\/login$/);
  await page.goto("/auth/login");
  await expect(page).toHaveURL(/\/login$/);
});

// Checked as HTTP redirects: loading the destination page for each one makes the test time out.
test("retired account pages redirect away", async ({ request }) => {
  for (const [path, destination] of [
    ["/auth/register", "/"],
    ["/portal", "/"],
    ["/portal/dashboard", "/"],
    ["/portal/donations", "/"],
    ["/portal/bookings", "/"],
    ["/portal/volunteer", "/"],
    ["/auth/forgot-password", "/login"],
    ["/auth/reset-password", "/login"],
  ]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(307);
    expect(new URL(response.headers().location, response.url()).pathname, path).toBe(destination);
  }
});

test("staff Google sign-in starts PKCE with an admin return path", async ({ page }) => {
  let authorizationUrl: URL | undefined;
  await page.route("**/auth/v1/authorize?**", async (route) => {
    authorizationUrl = new URL(route.request().url());
    await route.fulfill({
      contentType: "text/html",
      body: "<h1>OAuth provider test boundary</h1>",
    });
  });
  await page.goto("/login?redirectedFrom=%2Fadmin%2Freports");
  await page.getByRole("button", { name: "Continue with Google" }).click();
  await expect(page.getByRole("heading", { name: "OAuth provider test boundary" })).toBeVisible();
  expect(authorizationUrl?.searchParams.get("provider")).toBe("google");
  const callback = new URL(authorizationUrl!.searchParams.get("redirect_to")!);
  expect(callback.pathname).toBe("/auth/callback");
  expect(callback.searchParams.get("next")).toBe("/admin/reports");
  expect(authorizationUrl?.searchParams.get("code_challenge_method")).toBe("s256");
  expect(authorizationUrl?.searchParams.get("code_challenge")).toBeTruthy();
  const cookies = await page.context().cookies();
  const verifier = cookies.find((cookie) => cookie.name.includes("code-verifier"));
  expect(verifier).toMatchObject({ httpOnly: true, secure: true, sameSite: "Lax" });
});

test("an account without staff access is told what to do", async ({ page }) => {
  await page.goto("/login?error=staff_only");
  await expect(page.getByRole("alert").filter({ hasText: "staff access" })).toContainText(
    "ask an administrator to add your email address",
  );
  await expect(page.getByRole("button", { name: "Continue with Google" })).toBeEnabled();
});
