import { expect, test } from "@playwright/test";

test.describe("Projects", () => {
  test("lists resume projects and opens a detail page", async ({ page }) => {
    await page.goto("/projects");

    await expect(
      page.getByRole("heading", { name: /work and case studies/i }),
    ).toBeVisible();

    const firstProjectLink = page
      .getByRole("link", { name: /text-to-image generator using generative ai/i })
      .first();
    await expect(firstProjectLink).toBeVisible();
    await firstProjectLink.click();

    await expect(page).toHaveURL(/\/projects\/text-to-image-generator-using-generative-ai$/);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /text-to-image generator using generative ai/i,
      }),
    ).toBeVisible();
    await expect(
      page
        .getByRole("heading", { name: /project access/i })
        .locator("..")
        .getByText(/client work — NDA/i)
        .first(),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: /project access/i })).toBeVisible();
    await expect(
      page
        .getByRole("heading", { name: /project access/i })
        .locator("..")
        .getByRole("link", { name: /discuss this project/i }),
    ).toBeVisible();
    await expect(page.getByText(/not published/i)).toHaveCount(0);
    await expect(page.getByText(/not available/i)).toHaveCount(0);
  });

  test("filters projects by category", async ({ page }) => {
    await page.goto("/projects");

    await page.getByRole("button", { name: /^AI\b/i }).click();

    await expect(
      page.getByRole("link", { name: /text-to-image generator/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /supply chain management system/i }),
    ).toHaveCount(0);
  });
});
