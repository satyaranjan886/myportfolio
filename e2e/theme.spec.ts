import { expect, test } from "@playwright/test";

test.describe("Theme switching", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.removeItem("theme");
    });
  });

  test("toggle updates the resolved theme on the document root", async ({
    page,
  }) => {
    await page.goto("/");

    const toggle = page.getByRole("button", { name: /theme:/i });
    await expect(toggle).toBeVisible();

    await toggle.click();
    await expect
      .poll(async () => page.evaluate(() => document.documentElement.dataset.theme))
      .toBe("light");

    await toggle.click();
    await expect
      .poll(async () => page.evaluate(() => document.documentElement.dataset.theme))
      .toBe("dark");
  });
});
