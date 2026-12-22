import { expect, test, type Page } from "@playwright/test";

const EXPLORER = "/_internal/comps";

/** Collects what the page reports as an error. */
const watchErrors = (page: Page) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(`${page.url()}: ${error}`));
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(`${page.url()}: ${message.text()}`);
    }
  });
  return errors;
};

const open = async (page: Page, path: string) => {
  const response = await page.goto(path);
  await expect(page.locator("html[data-app-hydrated]")).toBeAttached();
  return response?.status();
};

/** 0 is black, 255 is white. */
const backgroundLightness = (page: Page) =>
  page.evaluate(() => {
    const canvas = document.createElement("canvas").getContext("2d")!;
    canvas.fillStyle = getComputedStyle(document.body).backgroundColor;
    canvas.fillRect(0, 0, 1, 1);
    const [r, g, b] = canvas.getImageData(0, 0, 1, 1).data;
    return (r! + g! + b!) / 3;
  });

for (const colorScheme of ["light", "dark"] as const) {
  test(`every page loads in ${colorScheme} mode`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.emulateMedia({ colorScheme });
    const errors = watchErrors(page);

    await open(page, EXPLORER);
    const links = await page
      .locator(`a[href^="${EXPLORER}/"]`)
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href")!));
    const paths = ["/", EXPLORER, ...new Set(links)];
    expect(paths.length).toBeGreaterThan(10);

    for (const path of paths) {
      expect(await open(page, path), path).toBe(200);
      await expect(page, path).toHaveTitle(/.+/);
      const lightness = await backgroundLightness(page);
      if (colorScheme === "dark") expect(lightness, path).toBeLessThan(60);
      else expect(lightness, path).toBeGreaterThan(200);
    }
    expect(errors).toEqual([]);
  });
}

test("the theme choice survives a reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await open(page, "/");
  await page.getByRole("button", { name: "Theme: system" }).click();
  await page.getByRole("button", { name: "Theme: light" }).click();
  await expect(page.locator("html.dark")).toBeAttached();
  await page.reload();
  await expect(page.locator("html.dark")).toBeAttached();
  await expect(page.getByRole("button", { name: "Theme: dark" })).toBeVisible();
});

test("an unknown address is a 404 page", async ({ page }) => {
  expect(await open(page, "/no-such-page")).toBe(404);
  await page.getByRole("link", { name: "Go to the home page" }).click();
  await expect(page).toHaveURL("/");
});

test("the response never holds the sign-in link", async ({ request }) => {
  const response = await request.post("/api/auth/request-magic-link", {
    data: { email: "owner@example.com" },
  });
  expect(response.ok()).toBe(true);
  expect(await response.text()).not.toContain("token");
});
