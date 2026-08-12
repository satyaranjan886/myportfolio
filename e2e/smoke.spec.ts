import { expect, test } from "@playwright/test";

const PUBLIC_ROUTES = [
  { path: "/", heading: /fullstack engineer building production web applications/i },
  { path: "/about", heading: /fullstack engineering with python/i },
  { path: "/projects", heading: /work and case studies/i },
  { path: "/experience", heading: /professional timeline/i },
  { path: "/services", heading: /services for ai/i },
  { path: "/case-studies", heading: /engineering write-ups/i },
  { path: "/resume", heading: /^resume$/i },
  { path: "/contact", heading: /start a project/i },
];

test.describe("Route smoke", () => {
  for (const route of PUBLIC_ROUTES) {
    test(`loads ${route.path}`, async ({ page }) => {
      await page.goto(route.path);
      await expect(page.locator("#main-content")).toBeVisible();
      await expect(
        page.getByRole("heading", { level: 1, name: route.heading }),
      ).toBeVisible();
    });
  }
});
