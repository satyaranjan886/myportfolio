# Theming

> **Phase 27 implemented.** System-first light/dark with manual override and no flash on load.

## Behavior

| Preference | Stored in | Resolved class on `<html>` |
| --- | --- | --- |
| System (default) | `localStorage.theme = "system"` or unset | `light` or `dark` from OS |
| Light | `"light"` | `light` |
| Dark | `"dark"` | `dark` |

The header **theme toggle** cycles: System → Light → Dark.

When preference is **system**, OS changes update the resolved theme automatically.

## Implementation

| Piece | Location |
| --- | --- |
| Theme API | `src/lib/theme.ts` |
| Boot script (before paint) | `themeInitScript` in `<head>` via `src/app/layout.tsx` |
| Toggle UI | `src/components/navigation/theme-toggle.tsx` |
| CSS tokens | `src/styles/globals.css` |

### DOM attributes (debugging)

After apply:

- `html.light` or `html.dark` — resolved palette
- `data-theme` — `"light"` \| `"dark"`
- `data-theme-preference` — `"light"` \| `"dark"` \| `"system"`
- `style="color-scheme: …"` — native form controls / scrollbars

### Tailwind `dark:` variant

Configured for **class strategy** (not media-only):

```css
@custom-variant dark (&:where(.dark, .dark *));
```

Utilities like `dark:opacity-50` follow the manual toggle, not just OS preference.

## Token layers

1. `:root` — light defaults
2. `@media (prefers-color-scheme: dark) { :root:not(.light) }` — system dark fallback if boot script fails
3. `html.light` / `html.dark` — explicit overrides (primary path after boot)

## Components verified

Hero, cards, forms, footer, architecture diagram, navigation, buttons, code/mono labels, project placeholder images.

## Owner notes

- No `next-themes` dependency — lightweight custom module
- Do not remove `suppressHydrationWarning` on `<html>`; theme is client-resolved
- Print styles force light output regardless of theme
