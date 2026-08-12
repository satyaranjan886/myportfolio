# SEO

> **Phase 20 implemented.** Professional metadata, sitemap, robots, and JSON-LD.

## Goals

- Clear indexing of primary pages
- Accurate identity metadata (no fabricated claims in structured data)
- Shareable Open Graph / Twitter cards
- Fast Core Web Vitals support SEO indirectly

## Configurable inputs

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_SITE_NAME=Your Name
NEXT_PUBLIC_AUTHOR_NAME=Your Name
```

Plus `site.seo` in `src/content/site.ts`:

| Field | Purpose |
| --- | --- |
| `titleTemplate` | Page titles — `%s · Portfolio` |
| `defaultDescription` | Fallback meta description |
| `ogImage` | Optional path e.g. `/og/og-default.png` |

## On-page metadata

All routes use `createPageMetadata()` from `src/lib/metadata.ts`:

| Element | Approach |
| --- | --- |
| Title | Per-route via `metadata` export / `generateMetadata` |
| Description | Unique, factual summaries |
| Canonical | Absolute URL from `NEXT_PUBLIC_SITE_URL` |
| `metadataBase` | Set from site URL for relative OG paths |
| Authors / creator | From env + site content |
| Open Graph | title, description, url, siteName, locale, images |
| Twitter | `summary_large_image` when OG image exists, else `summary` |

## Technical routes

| Route | File |
| --- | --- |
| Sitemap | `src/app/sitemap.ts` — static pages + project slugs |
| Robots | `src/app/robots.ts` — allow `/`, disallow `/design-system` |

## Structured data (JSON-LD)

Implemented in `src/lib/json-ld.ts`, rendered via `src/components/seo/`:

| Schema | Where | Rules |
| --- | --- | --- |
| **Person** | Global layout | name, url, jobTitle, description, sameAs (GitHub/LinkedIn when set) |
| **WebSite** | Global layout | name, url, description, inLanguage |
| **SoftwareApplication** | Project detail | Only when `status !== "example"` and content is not `PROJECT_CONTENT_TODO` |

Example/sample projects **do not** emit project schema — avoids fake structured claims.

## Open Graph image

1. Add `public/og/og-default.png` (1200×630 recommended).
2. Set `site.seo.ogImage = "/og/og-default.png"`.

Until configured, social cards use title + description without an image.

## Content hygiene

- No thin duplicate pages
- Example/TODO projects marked in UI; excluded from project JSON-LD
- Prefer HTTPS absolute URLs in canonical and schema (via `NEXT_PUBLIC_SITE_URL`)

## Verification

After deploy:

- View page source for `<script type="application/ld+json">`
- Open `/sitemap.xml` and `/robots.txt`
- Test share previews (LinkedIn, X, Slack) once OG image is set
- [Google Rich Results Test](https://search.google.com/test/rich-results) for Person/WebSite
