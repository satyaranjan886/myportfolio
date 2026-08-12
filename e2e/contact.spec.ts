import { expect, test } from "@playwright/test";

test.describe("Contact form", () => {
  test("shows validation errors for an empty submission", async ({ page }) => {
    await page.goto("/contact");

    await page.getByRole("button", { name: /send message/i }).click();

    await expect(page.getByText(/name is required/i)).toBeVisible();
    await expect(page.getByText(/email is required/i)).toBeVisible();
    await expect(page.getByText(/select a project type/i)).toBeVisible();
    await expect(page.getByText(/select a budget range/i)).toBeVisible();
    await expect(page.getByText(/message is required/i)).toBeVisible();
  });

  test("rejects an invalid email address", async ({ page }) => {
    await page.goto("/contact");

    await page.getByRole("textbox", { name: /name \(required\)/i }).fill("Test User");
    await page.getByRole("textbox", { name: /email \(required\)/i }).fill("not-an-email");
    await page.getByLabel(/^Project type/i).selectOption("backend");
    await page.getByLabel(/^Budget range/i).selectOption("2k-5k");
    await page.getByRole("textbox", { name: /message \(required\)/i }).fill(
      "This is a long enough message for validation.",
    );

    await page.getByRole("button", { name: /send message/i }).click();
    await expect(page.getByText(/valid email address/i)).toBeVisible();
  });
});
