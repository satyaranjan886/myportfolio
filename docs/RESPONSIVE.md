# Responsive design

> Phase 18 — layout QA across phone, tablet, laptop, and desktop widths.

## Breakpoints tested

Verify in DevTools (or real devices) at:

| Width | Typical device |
| --- | --- |
| 320px | Small phone |
| 375px | iPhone SE / mini |
| 390px | iPhone 14/15 |
| 430px | iPhone Plus / Pro Max |
| 768px | iPad portrait |
| 1024px | iPad landscape / small laptop |
| 1280px | 13–14" laptop |
| 1440px | 16" MacBook / desktop |
| 1728px | Large laptop |
| 1920px | Full HD monitor |

## Layout rules

- **No horizontal overflow** — `overflow-x: clip` on `html`/`body`; flex children use `min-w-0` where needed.
- **Section spacing** — tighter vertical rhythm below `640px` via CSS tokens (`--ds-section-*`).
- **Typography** — headings scale from `text-xl`/`text-2xl` on phones to larger sizes at `sm`/`lg`.
- **Touch targets** — header controls, nav links, and social icons target ≥44px (`min-h-11`).
- **Cards** — single column by default; multi-column at `md`/`lg` where appropriate.
- **Filters / tech strip** — horizontal scroll on narrow viewports with hidden scrollbars and edge padding.

## Component notes

| Area | Behavior |
| --- | --- |
| Header | Brand truncates on very narrow screens; primary nav hidden below `md`; drawer menu |
| Hero | Full-width CTAs below `sm`; staggered type scale at 320px |
| Footer | Single column on phone/tablet; 3-column grid from `lg` |
| Projects | Filter toolbar scrolls; cards stack until `lg` |
| Architecture | Diagram stacks until `lg`; caption stacks on mobile |
| Contact | Form fields stack; submit full-width on mobile |
| Resume | Actions stack on mobile; document scrolls if needed |
| Dialog | `max-h` + scroll on small viewports |

## Manual checklist

- [x] Home scrolls without sideways movement at 320px (overflow guards)
- [x] Mobile menu opens/closes; panel respects safe-area inset
- [x] Project filters scroll horizontally on phone
- [x] Contact form usable one-handed (full-width submit)
- [x] Resume print layout unchanged
- [x] Images scale within cards and project headers

Automated coverage: `docs/QA.md`, `npm run test:all`.

## Commands

```bash
npm run dev    # local visual QA
npm run build  # production bundle check
```
