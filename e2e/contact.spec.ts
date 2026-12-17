import { expect, test } from "@playwright/test";

test.describe("Contact form", () => {
  test("shows validation errors for an empty submission", async ({
    page,
  }) => {
    await page.goto("/contact");

    await page.getByRole("button", { name: /send message/i }).click();

    await expect(page.getByText(/name is required/i)).toBeVisible();
    await expect(page.getByText(/email is required/i)).toBeVisible();
    await expect(page.getByText(/what you need/i)).toBeVisible();
  });

  test("rejects an invalid email address", async ({ page }) => {
    await page.goto("/contact");

    await page.getByRole("textbox", { name: /name \(required\)/i }).fill(
      "Test User",
    );
    await page
      .getByRole("textbox", { name: /email \(required\)/i })
      .fill("not-an-email");
    await page
      .getByRole("textbox", { name: /what do you need\? \(required\)/i })
      .fill("This is a long enough message for validation.");

    await page.getByRole("button", { name: /send message/i }).click();
    await expect(page.getByText(/valid email address/i)).toBeVisible();
  });

  test("exposes an optional company/role field and a budget select", async ({
    page,
  }) => {
    await page.goto("/contact");

    await expect(
      page.getByLabel(/company\s*\/\s*role/i),
    ).toBeVisible();
    await expect(page.getByLabel(/estimated budget/i)).toBeVisible();
  });
});
