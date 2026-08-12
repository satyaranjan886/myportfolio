import { expect, test } from "@playwright/test";

test.describe("Not found", () => {
  test("shows a helpful 404 page", async ({ page }) => {
    await page.goto("/this-route-does-not-exist");
    await expect(page.getByRole("heading", { name: /page not found/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /back to home/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /view projects/i })).toBeVisible();
  });
});
