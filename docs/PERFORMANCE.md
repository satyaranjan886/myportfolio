# Performance

> **Phase 31 complete.** Production audit — Motion removed from global shell; Motion scoped to hero + architecture chunks only.

## Targets

- Strong Lighthouse performance score
- Fast LCP on home (hero is server-rendered; no heavy media above the fold)
- Minimal JavaScript on initial route
- Lazy-loaded below-fold interactive sections

## Phase 31 audit summary

| Area | Finding | Action |
| --- | --- | --- |
| Bundle | Motion was pulled into layout via mobile nav | Replaced with CSS keyframe panel + `usePrefersReducedMotion` |
| Bundle | Dead `HoverLift` wrapper | Removed |
| Code split | Home below-fold sections | Added dynamic import for experience, currently building, open source |
| Images | All placeholders are SVG (&lt;1.1 KB each) | No raster bloat; `ProjectImage` ready for WebP/AVIF |
| Dependencies | 7 runtime deps — all justified | No removals needed |
| Fonts | `next/font` + `display: swap` | Already optimal |
| Network | No third-party scripts | Self-hosted fonts via Next |
| Rendering | 18/18 routes static/SSG except contact API | Fast TTFB on Vercel |

**Motion runtime** now loads in a dedicated chunk (~134 KB) used by hero entrance and architecture diagrams — not the global header shell.

## Architecture choices

| Pattern | Implementation |
| --- | --- |
| Server Components | Default for pages, sections, cards, content |
| Client Components | Only for interactivity: header/menu, theme, forms, filters, dialogs, hero entrance, architecture diagrams |
| Motion library | Hero entrance + architecture diagrams only — **not** mobile nav, scroll reveal, or card hovers |
| Mobile nav | CSS `@keyframes mobile-nav-in` + unmount when closed |
| Scroll reveal | CSS + `IntersectionObserver` (`scroll-reveal.tsx`) |
| Code splitting | `next/dynamic` for featured projects, services, architecture, experience, currently building, open source (home), project showcase, project architecture diagram |
| Images | `ProjectImage` — `next/image` for raster (AVIF/WebP), native `img` for SVG placeholders |
| Fonts | `next/font` with `display: swap` |
| Hero background | CSS gradients only — no video |

## Client boundaries (intentional)

```
SiteHeader, ThemeToggle, MobileNav (CSS-only)
ContactForm, ProjectFilters, ProjectShowcase
HeroEntrance (+ items)
ArchitectureDiagram, ProjectArchitectureDiagram
ScrollReveal (lightweight — no Motion)
Dialog, Tooltip (design-system demos only)
ResumeActions, MicroInteractionsShell
```

## Image guidelines

See **`docs/ASSETS.md`** for the full asset system (Phase 28).

1. Replace SVG placeholders with WebP/PNG in `public/images/projects/`.
2. Use `assetPaths.images.projects.forSlug(slug)` in content for convention-based paths.
3. `ProjectImage` uses `variant` presets (`project-card`, `project-hero`, `screenshot`) for `sizes` and quality.
4. Set `priority` only for above-the-fold hero/detail header images.
5. Add remote image domains to `next.config.ts` when hosting screenshots externally.

## Config

```ts
// next.config.ts
images: {
  formats: ["image/avif", "image/webp"],
}
```

## Verification

```bash
npm run test:all     # lint + unit + build + e2e
npm run build        # production bundle
npm run start        # local prod server
# Lighthouse in Chrome DevTools (mobile + desktop)
```

Checklist:

- [x] Home LCP is hero text (no large image blocking)
- [x] Motion not in global layout bundle (mobile nav uses CSS)
- [x] `/projects` filter toolbar works after dynamic chunk loads
- [x] Architecture diagram interactive after scroll
- [x] Mobile menu opens/closes (e2e)
- [x] All public routes static or SSG

## Future (when content is real)

- Add `remotePatterns` in `next.config.ts` for CDN screenshots
- Run `@next/bundle-analyzer` if bundle grows after real images/diagrams
- Consider lazy-loading hero Motion if LCP budget tightens on slow devices
