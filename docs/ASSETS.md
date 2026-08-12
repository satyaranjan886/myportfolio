# Asset System

> **Phase 28 implemented.** Static files live under `public/`; paths and dimensions are centralized in code.

## Directory layout

```text
public/
├── images/
│   ├── projects/          # Project cards + detail hero (1200×750 / 1200×675)
│   ├── profile/           # Avatar / headshot (512×512)
│   ├── social/            # Optional share / badge artwork
│   └── case-studies/      # Case study visuals (1200×675)
├── og/                    # Open Graph previews (1200×630)
├── icons/                 # Favicon / PWA icons (add when ready)
└── resume/                # PDF resume (e.g. resume.pdf)
```

Each folder includes a **placeholder SVG** (or `.gitkeep`) until real assets are supplied. Do not hotlink random internet images — use files you own or have licensed.

## Code references

| Concern | Location |
| --- | --- |
| Paths & dimensions | `src/lib/assets.ts` |
| Project / screenshot images | `ProjectImage` (`src/components/ui/project-image.tsx`) |
| Profile avatar | `ProfileImage` (`src/components/ui/profile-image.tsx`) |
| Image optimization | `next.config.ts` → `images.formats`, `deviceSizes` |

### Recommended dimensions

| Use | Size | Aspect |
| --- | --- | --- |
| Project card | 1200 × 750 | 16∶10 |
| Project detail hero | 1200 × 675 | 16∶9 |
| Case study | 1200 × 675 | 16∶9 |
| Profile | 512 × 512 | 1∶1 |
| Open Graph | 1200 × 630 | ~1.91∶1 |

Export raster assets as **WebP** or **PNG**; `next/image` serves AVIF/WebP automatically.

## Owner workflow

### Add a project screenshot

1. Save as `public/images/projects/{slug}.webp` (e.g. `example-ai-saas-platform.webp`).
2. In `src/content/projects/index.ts`, set:

```ts
image: {
  src: assetPaths.images.projects.forSlug("example-ai-saas-platform"),
  alt: "Describe what the screenshot shows",
},
```

Or keep the placeholder until the real file exists:

```ts
src: assetPaths.images.projects.placeholder,
```

### Add a resume PDF

1. Place file at `public/resume/resume.pdf`.
2. Set `site.resumePath = "/resume/resume.pdf"` in `src/content/site.ts`.

### Replace Open Graph image

1. Add `public/og/default.png` (1200×630) — or update `site.seo.ogImage`.
2. Default until then: `public/og/default.svg`.

### Profile photo (optional)

1. Add `public/images/profile/photo.webp`.
2. Use `<ProfileImage src="/images/profile/photo.webp" alt="…" />` when a hero/profile block is added.

## Placeholder behavior

SVG placeholders render with native `<img>`. Raster paths use `next/image` with responsive `sizes` and quality presets per `ImageVariant`:

- `project-card` — listing grids
- `project-hero` — detail page header (16∶9)
- `screenshot` — detail galleries
- `profile` — square avatar
- `og` — social preview

Dark mode applies a subtle filter to placeholder classes (see `globals.css` → `.project-placeholder-image`).

## Remote images

To load screenshots from a CDN, add `images.remotePatterns` in `next.config.ts` and use the full URL in content.
