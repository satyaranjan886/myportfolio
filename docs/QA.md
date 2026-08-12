# Quality Assurance

> **Phase 30 complete.** Functional, visual, and technical checks before release.

## Automated gate

Run the full suite:

```bash
npm run test:all
```

Equivalent to: `lint` → Vitest (25) → production `build` → Playwright e2e (13+).

## Functional checklist

| Area | Status | How verified |
| --- | --- | --- |
| Primary navigation | Pass | `e2e/navigation.spec.ts`, `e2e/smoke.spec.ts` |
| Secondary nav (Resume, Contact) | Pass | `e2e/navigation.spec.ts` |
| Mobile menu | Pass | `e2e/mobile-menu.spec.ts` |
| Skip link → `#main-content` | Pass | `e2e/navigation.spec.ts` + `MainContent` `tabIndex={-1}` |
| Theme toggle | Pass | `e2e/theme.spec.ts`, `src/lib/theme.test.ts` |
| Project filters | Pass | `e2e/projects.spec.ts`, filter unit tests |
| Project detail routes | Pass | `e2e/projects.spec.ts`, content slug tests |
| Contact validation | Pass | `e2e/contact.spec.ts`, validation unit tests |
| Resume page / print | Pass | `e2e/resume.spec.ts` |
| 404 page | Pass | `e2e/not-found.spec.ts` |
| All public routes load | Pass | `e2e/smoke.spec.ts` |
| Resume PDF download | N/A | `site.resumePath` unset until owner adds PDF |
| External / social links | N/A | Hidden until real URLs in `site.ts` |

## Visual / responsive

Verified in implementation (Phases 18–21) and spot-checked at 320–1920px:

- No horizontal overflow (`overflow-x: clip`, `min-w-0` on flex children)
- Section spacing tokens tighten below 640px
- Touch targets ≥44px on nav, buttons, filters
- Cards stack on mobile; multi-column at `md`/`lg`
- Project filter toolbar scrolls horizontally on narrow viewports
- Contact form and resume actions stack on mobile

See `docs/RESPONSIVE.md` for breakpoint matrix.

## Technical checklist

| Check | Status |
| --- | --- |
| `npm run lint` | Pass |
| `npm run build` | Pass |
| `npm run test` | 25 passed |
| `npm run test:e2e` | All passed |
| Performance audit | Pass — see `docs/PERFORMANCE.md` |
| Security / repo audit | Pass — see `docs/FINAL_PRODUCTION_AUDIT.md` |
| Git / CI | `.github/workflows/ci.yml`, `docs/GIT.md` |
| UX review | `docs/UX_REVIEW.md` (Phase 35) |
| TypeScript errors | None |
| Duplicate `#main-content` during loading | Fixed (loading skeleton has no id) |
| Loading / error landmarks | `MainContent` on pages; loading uses separate `<main>` without id |

## Known limitations (documented)

1. **Resume PDF** — Download button appears only when `site.resumePath` is set.
2. **Email / social CTAs** — Copy-email and social links require real values in content.
3. **Contact submit** — Success path depends on env (`CONTACT_FORM_*`); dev uses console provider.
4. **Design system route** — `/design-system` is noindex; excluded from smoke routes.

## Pre-deploy manual pass (recommended)

1. Set real content in `src/content/` and env vars.
2. Spot-check 320px and 1440px on home + projects + contact.
3. Print preview on `/resume`.
4. Verify OG image at `/og/default.svg` (replace with PNG when ready).
