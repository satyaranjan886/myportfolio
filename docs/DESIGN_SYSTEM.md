# Design System

> Visual identity and UI tokens for the portfolio. **Phase 2 implemented.**

## Design direction

**Premium · Minimal · Modern · Technical · Elegant · Developer-focused · Friendly · Highly readable**

Inspiration for *quality of usability* (not visual cloning): Linear, Vercel, Raycast, Stripe, GitHub, strong engineering portfolios.

### Principles

1. Content and hierarchy first; decoration second.
2. One job per section; avoid card clutter unless interaction needs a container.
3. Subtle motion that aids orientation; respect `prefers-reduced-motion`.
4. Dark mode is a first-class experience (comfortable for long reading).
5. Light mode stays clean and professional—not washed out.
6. Avoid AI-default aesthetics: purple-on-white gradients, cream+terracotta serif tropes, newspaper broadsheet layouts, glow spam, pill clusters.

## Identity: Signal Graph

Quiet technical confidence. Cool graphite surfaces, hairline borders, soft elevation, and a restrained **teal** accent (not purple). Monospace is reserved for technical labels, badges, and metrics.

### Typography

| Role | Family |
| --- | --- |
| Sans / UI / headings | **Plus Jakarta Sans** (`--font-sans-family`) |
| Mono | **JetBrains Mono** (`--font-mono-family`) |

Body line-height ~1.65. Heading scale via `Heading` (`h1`–`h4`).

### Color tokens (OKLCH)

Defined in `src/styles/globals.css`:

| Token | Role |
| --- | --- |
| `--background` / `--foreground` | Page canvas and primary text |
| `--muted` / `--muted-foreground` | Secondary surfaces and text |
| `--card` / `--card-foreground` | Elevated surfaces |
| `--border` / `--input` | Dividers and field borders |
| `--accent` / `--accent-foreground` / `--accent-soft` | CTA, focus, soft highlight |
| `--success` / `--destructive` | Status and errors |
| `--ring` | Focus ring |

Theme resolution:

1. System preference via `prefers-color-scheme` (default)
2. Manual override via `html.light` / `html.dark` (**Phase 27** — see `docs/THEMING.md`)

### Spacing & radius

- Section rhythm: `--ds-section-sm`, `--ds-section-md`, `--ds-section-lg` (used by `Section`)
- Radius: `--ds-radius-sm`, `--ds-radius-md`, `--ds-radius-lg`
- Container max width: `--container-max` (72rem)
- Header height: `--header-height`

### Shadows

- `--shadow-soft` — resting cards
- `--shadow-lift` — hover elevation

## Component inventory

Implemented under `src/components/ui/`:

| Component | File |
| --- | --- |
| Button (+ `buttonVariants`) | `button.tsx` |
| Badge | `badge.tsx` |
| Card | `card.tsx` |
| Section | `section.tsx` |
| Container | `container.tsx` |
| Heading | `heading.tsx` |
| Tooltip | `tooltip.tsx` |
| Dialog | `dialog.tsx` |
| NavItem | `nav-item.tsx` |
| ProjectCard | `project-card.tsx` |
| TechBadge | `tech-badge.tsx` |
| TimelineItem | `timeline-item.tsx` |
| SocialLink | `social-link.tsx` |
| MetricCard | `metric-card.tsx` |
| TextLink | `text-link.tsx` |
| CopyEmailButton / EmailWithCopy | `copy-email-button.tsx`, `email-with-copy.tsx` |
| ToastProvider | `toast-provider.tsx` |
| ScrollProgress | `scroll-progress.tsx` |

Showcase (noindex): `/design-system`

### Dependencies added in Phase 2

- `clsx`, `tailwind-merge` — `cn()` conflict resolution
- `lucide-react` — icons for social/dialog/project actions

## Accessibility of the system

- Semantic primitives where possible (`button`, `a`, `dialog`, `tooltip`)
- Visible `:focus-visible` / ring tokens
- Touch-friendly targets (`min-h-11`) on nav/social/actions
- Reduced-motion: transitions/animations collapsed in CSS
- Status copy includes text, not color alone

## Motion

Phase 17 uses the `motion` package selectively: **hero stagger** and **architecture diagram** interactions. Section scroll reveal uses CSS + `IntersectionObserver` (Phase 21). Card and button hovers use CSS transitions.

### Micro-interactions (Phase 26)

| Pattern | Where |
| --- | --- |
| `.link-underline` | Footer links, project CTAs, `TextLink` |
| Button lift | `buttonVariants` primary/outline/secondary |
| Card hover | `Card` with `interactive` |
| `.icon-hover` | `SocialLink`, copy controls |
| Scroll progress | Top-of-page reading indicator |
| Toast | Email copy confirmation (`ToastProvider`) |
| Anchor scroll | `Section` `scroll-mt` + `HashScroll` for `/#section` URLs |

All motion respects `prefers-reduced-motion` in `globals.css`.

Responsive spacing and type scale tighten below `640px`; see `docs/RESPONSIVE.md`.
