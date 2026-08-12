# Accessibility

> Target: WCAG 2.2 AA practices where practical. **Phase 19 implemented.**

## Principles

1. Prefer **semantic HTML** over ARIA.
2. Add ARIA only when native semantics cannot express the pattern (e.g. mobile menu disclosure).
3. Keyboard parity for all interactive flows.
4. Respect `prefers-reduced-motion`.
5. Maintain contrast in light and dark themes (see `docs/THEMING.md`).

## Requirements checklist

### Structure

- [x] Landmark regions: header, nav, main, footer
- [x] Correct heading hierarchy (single `h1` per page; home hero + section `h2`s)
- [x] Lists for list content; `<time>` elements on experience timeline

### Navigation

- [x] Skip-to-content link
- [x] Desktop and mobile nav fully keyboard operable
- [x] Mobile menu: focus trap, Escape to close, close on route change, focus return
- [x] `aria-expanded` / `aria-controls` on menu button
- [x] Background scroll locked while menu open

### Interactive

- [x] Visible focus styles on all controls (`:focus-visible` + component rings)
- [x] Buttons are `<button>`; links are `<a href>`
- [x] Icon-only controls have accessible names
- [x] Dialogs: focus trap, Escape, restore focus, non-focusable backdrop
- [x] Tooltips attach `aria-describedby` to the focusable trigger

### Forms (contact)

- [x] Labels associated with inputs
- [x] Required fields announced (`required`, `aria-required`, sr-only “required”)
- [x] Error messages linked via `aria-describedby` / `aria-invalid`
- [x] Focus moves to first invalid field on submit
- [x] Success (`role="status"`) and failure (`role="alert"`) announced

### Media & motion

- [x] Informative images use content-driven alt text; decorative marks `aria-hidden`
- [x] Decorative motion disabled or minimized under reduced motion
- [x] No content that flashes or causes layout jump on animation

### Visual

- [x] Text contrast via OKLCH token palette (light + dark)
- [x] Status not conveyed by color alone (availability label + indicator; sr-only status on building rows)
- [x] Touch targets comfortably sized on mobile (`min-h-11`)

## Key implementations

| Area | Location |
| --- | --- |
| Focus trap hook | `src/lib/use-focus-trap.ts` |
| Dialog | `src/components/ui/dialog.tsx` |
| Mobile menu | `src/components/navigation/mobile-nav.tsx` |
| Contact form | `src/components/contact/contact-form.tsx` |
| Project filters | `fieldset` + `legend` in `project-filters.tsx` |

## Testing approach

| Method | When |
| --- | --- |
| Keyboard-only walkthrough | Each interactive phase |
| Screen reader spot-check | Nav, form, dialogs |
| Automated axe/lighthouse a11y | QA phases |
| Vitest + Playwright spot checks | Phase 29 — nav, filters, form labels, skip link |
| Reduced-motion OS setting | Animation phase |

## Out of scope caveats

Full certified WCAG audit is not assumed; we implement AA-oriented practices and fix issues found in QA.
