import { expect, test } from "@playwright/test";

test.describe("Resume", () => {
  test("renders resume content and print action", async ({ page }) => {
    await page.goto("/resume");
    await expect(page.getByRole("heading", { name: /^resume$/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /print \/ save as pdf/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /download resume pdf/i })).toBeVisible();
    await expect(page.locator(".resume-document")).toBeVisible();
  });
});
