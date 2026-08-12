# Testing

> **Phase 29 implemented.** User-facing behavior covered with Vitest + React Testing Library (unit/component) and Playwright (e2e).

## Commands

```bash
npm run test          # Vitest unit + component tests (single run)
npm run test:watch    # Vitest watch mode
npm run test:e2e      # Playwright end-to-end (starts dev server)
npm run test:e2e:ui   # Playwright UI mode
npm run test:all      # lint + unit + build + e2e (QA gate)
```

First-time Playwright browsers:

```bash
npx playwright install chromium
```

## Stack

| Layer | Tool | Scope |
| --- | --- | --- |
| Unit / component | Vitest + RTL | Validation, theme, filters, nav a11y, content helpers |
| End-to-end | Playwright | Navigation, projects, contact form, theme toggle, mobile menu, route smoke, 404, resume |

## What we test (and avoid)

**In scope**

- Contact form validation rules
- Theme preference resolution and cycling
- Project filter logic and filter UI semantics
- Project slug helpers for routes
- Primary navigation and mobile menu flows
- Project list → detail links
- Accessible filter/nav patterns (`aria-pressed`, `aria-current`, fieldset legend)

**Out of scope**

- Snapshot tests of full pages
- Trivial className or implementation-only assertions
- External network / real email delivery

## Layout

```text
src/**/*.test.ts(x)     # Vitest
e2e/*.spec.ts           # Playwright
vitest.config.ts
vitest.setup.ts
playwright.config.ts
```

## CI suggestion

```bash
npm run test:all
```

On GitHub, **Actions** runs the same gate on push/PR via `.github/workflows/ci.yml`. First-time Playwright in CI installs Chromium automatically in the workflow.

Local Playwright browsers:

```bash
npx playwright install chromium
```

Playwright config uses `reuseExistingServer` locally and a single worker on CI for stability.
