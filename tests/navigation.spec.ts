import { test, expect } from "@playwright/test";

test("the homepage footer offers a working contact route", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/YAD Cambodia/);
  const contactLink = page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Contact Us", exact: true })
    .last();
  await expect(contactLink).toHaveAttribute("href", "/contact");
  await contactLink.click();
  await expect(page).toHaveURL(/\/contact$/);
});

test("homepage program discovery opens the programs overview", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Explore our programs", exact: true }).click();
  await expect(page).toHaveURL(/\/programs$/);
});

for (const program of ["dytp", "digital-literacy", "community-education", "porridge-nutrition"]) {
  test(`${program} keeps its heading inside the reading column`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/programs/${program}`);
      const heading = page.getByRole("heading", { level: 1 });
      await expect(heading).toBeVisible();
      await expect
        .poll(async () => {
          const box = await heading.boundingBox();
          return !!box && box.x > 0 && box.x + box.width <= width;
        })
        .toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
  });
}

test("wide desktops retain the homepage content cap", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto("/");
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toBeVisible();
  const container = heading.locator(
    "xpath=ancestor::div[contains(@class, 'max-w-container-max')][1]",
  );
  await expect(container).toHaveCSS("max-width", "1280px");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1920);
});

test("phone navigation hides collapsed links and restores focus after Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/get-involved");
  const toggle = page.getByRole("button", { name: "Toggle navigation menu" });
  await toggle.click();
  const drawer = page.getByRole("dialog", { name: "Site navigation" });
  await expect(drawer.getByRole("link", { name: "Core Programs" })).toHaveCount(0);
  await drawer.getByRole("button", { name: "Our Work" }).click();
  await expect(drawer.getByRole("link", { name: "Core Programs" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(drawer).toHaveCount(0);
  await expect(toggle).toBeFocused();
});

test("program and involvement anchors reach their sections without tablet overflow", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto("/programs");
  await page
    .getByRole("navigation", { name: "Programs on this page" })
    .getByRole("link", { name: "Porridge" })
    .click();
  await expect(page.locator("#porridge-nutrition")).toBeInViewport();
  await page.goto("/get-involved");
  await page.getByRole("link", { name: "Explore ways to help" }).click();
  await expect(page.locator("#pathways")).toBeInViewport();
  await expect(
    page.locator("#pathways").getByRole("link").filter({ hasText: "Volunteer with us" }),
  ).toHaveAttribute("href", "/get-involved/volunteer");
  await expect(
    page.locator("#pathways").getByRole("link").filter({ hasText: "Partner With Us" }),
  ).toHaveAttribute("href", "/partner");
  for (const route of ["/get-involved", "/impact"]) {
    await page.goto(route);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(1024);
  }
});

for (const route of [
  "/event",
  "/news",
  "/services",
  "/report",
  "/partner",
  "/donors",
  "/about/governance",
  "/about/team/resident",
  "/about/team/alumni",
]) {
  test(`${route} has one visible page heading and fits phone and tablet screens`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const width of [375, 1024]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const heading = page.locator("main:visible").getByRole("heading", { level: 1 });
      await expect(heading).toHaveCount(1);
      await expect(heading).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
  });
}

test("old program addresses redirect to the renamed pages", async ({ page }) => {
  for (const [from, to] of [
    ["/programs/dltc", "/programs/dytp"],
    ["/programs/community-schools", "/programs/community-education"],
    ["/programs/porridge-for-hope", "/programs/porridge-nutrition"],
  ]) {
    await page.goto(from);
    await expect(page).toHaveURL(new RegExp(`${to}$`));
  }
});

test("programs overview links every program page and alternates sides", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/programs");
  for (const slug of ["dytp", "digital-literacy", "community-education", "porridge-nutrition"]) {
    await expect(page.locator(`#${slug} a[href="/programs/${slug}"]`)).toBeVisible();
  }
  const photoLeft = async (slug: string) => {
    const block = page.locator(`#${slug}`);
    const photo = await block.getByRole("img").first().boundingBox();
    const heading = await block.getByRole("heading", { level: 2 }).boundingBox();
    return photo!.x < heading!.x;
  };
  expect(await photoLeft("dytp")).toBe(true);
  expect(await photoLeft("digital-literacy")).toBe(false);
  expect(await photoLeft("community-education")).toBe(true);
  expect(await photoLeft("porridge-nutrition")).toBe(false);
});

test("an unknown program address shows the not-found page", async ({ page }) => {
  await page.goto("/programs/not-a-program");
  await expect(page.getByRole("heading", { level: 1, name: "Page Not Found" })).toBeVisible();
});

test("community centers overview links both centers and opens a door", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/community-centers");
  for (const slug of ["ponlok-tompeang", "ylc-7ng"]) {
    await expect(page.locator(`#${slug} a[href="/community-centers/${slug}"]`)).toBeVisible();
  }
  await expect(page.getByText("Temporary photo", { exact: true })).toHaveCount(0);
  const firstPhoto = await page.locator("#ponlok-tompeang img").getAttribute("src");
  const secondPhoto = await page.locator("#ylc-7ng img").getAttribute("src");
  expect(firstPhoto).toBeTruthy();
  expect(secondPhoto).toBeTruthy();
  expect(firstPhoto).not.toBe(secondPhoto);
  const peek = page.getByRole("button", { name: "Peek inside Ponlok Tompeang Center" });
  await peek.click();
  await expect(
    page.getByRole("button", { name: "Close the door Ponlok Tompeang Center" }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("activity finder highlights one group at a time", async ({ page }) => {
  await page.goto("/community-centers");
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await expect(page.getByText("2 play activities highlighted")).toBeVisible();
  await page.getByRole("button", { name: "Everything" }).click();
  await expect(page.getByText("All 8 activities")).toBeVisible();
});

for (const center of ["ponlok-tompeang", "ylc-7ng"]) {
  test(`${center} center page fits every width without temporary photo labels`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/community-centers/${center}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.getByText("Temporary photo", { exact: true })).toHaveCount(0);
      await expect(page.locator('section[aria-labelledby="center-photos"] img')).toHaveCount(3);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
  });
}
