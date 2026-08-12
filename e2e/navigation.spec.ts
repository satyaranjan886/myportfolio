import { expect, test } from "@playwright/test";
import { PRIMARY_NAV, SECONDARY_NAV } from "../src/lib/constants";

test.describe("Navigation", () => {
  test("primary header links route to expected pages", async ({ page }) => {
    await page.goto("/");

    for (const item of PRIMARY_NAV) {
      await page.getByRole("navigation", { name: "Primary" }).getByRole("link", {
        name: item.label,
        exact: true,
      }).click();
      await expect(page).toHaveURL(new RegExp(`${item.href}$`));
      await page.goto("/");
    }
  });

  test("secondary header links route to contact and resume", async ({ page }) => {
    await page.goto("/");

    for (const item of SECONDARY_NAV) {
      await page
        .getByRole("link", { name: item.label, exact: true })
        .first()
        .click();
      await expect(page).toHaveURL(new RegExp(`${item.href}$`));
      await page.goto("/");
    }
  });

  test("skip link targets and focuses main content", async ({ page }) => {
    await page.goto("/");
    const skipLink = page.getByRole("link", { name: /skip to content/i });
    await expect(skipLink).toHaveAttribute("href", "#main-content");
    await skipLink.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main-content$/);
    await expect(page.locator("#main-content")).toBeFocused();
  });
});
