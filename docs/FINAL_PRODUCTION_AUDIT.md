# Final Production Audit

> **Phase 32 complete.** Pre-deployment security and repository review.  
> **Date:** August 2026 · **Stack:** Next.js 16 App Router · TypeScript · Tailwind v4

This document is the single pre-launch checklist for owners, reviewers, and deployers. It consolidates architecture, features, tests, limitations, env vars, deployment, SEO, accessibility, and performance status.

---

## 1. Security audit

### Repository hygiene

| Check | Status | Notes |
| --- | --- | --- |
| No `.env` / `.env.local` committed | **Pass** | Only `.env.example` tracked; `.gitignore` excludes `.env.*` |
| No private keys (`.pem`, `.key`, `.p12`) | **Pass** | Patterns in `.gitignore`; none in repo |
| No credential JSON files | **Pass** | `credentials.json`, `service-account*.json`, `secrets.json` ignored |
| No API keys / tokens in source | **Pass** | Grep audit clean; secrets via server env only |
| `npm audit` (moderate+) | **Pass** | 0 vulnerabilities at audit time |
| Sensitive personal data in repo | **Pass** | Identity fields use `PROJECT_CONTENT_TODO` placeholders |

### Server / client boundary

| Control | Location |
| --- | --- |
| Server-only env accessor | `src/lib/env.ts` |
| Public-secret leak guard | `assertNoPublicSecretLeaks()` in `src/lib/contact/index.ts` |
| HTTPS webhook enforcement (prod) | `assertSecureEndpoint()` |
| Contact API hardening | `src/app/api/contact/route.ts` |
| Rate limiting | `src/lib/security/rate-limit.ts` (5 req/min/IP, in-memory) |
| Input validation | `src/lib/validations.ts` |
| Generic error messages | Contact API + `src/components/errors/route-error.tsx` (no stack traces in UI) |

### HTTP headers (`next.config.ts`)

- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

### External links

- `_blank` links use `rel="noopener noreferrer"` (project cards, headers, OSS, resume, social links).
- GitHub / LinkedIn / demo URLs are **hidden** until set in `src/content/site.ts` and project content — no fake outbound links.

### Pre-deploy security actions (owner)

- [ ] Set production env vars in Vercel (never commit)
- [ ] Confirm `CONTACT_FORM_ENDPOINT` uses `https://`
- [ ] Verify `.env.local` is not tracked after local dev
- [ ] Replace `PROJECT_CONTENT_TODO` with real identity before public launch

See **`docs/SECURITY.md`** for full detail.

---

## 2. Architecture

**Pattern:** Next.js App Router with React Server Components by default; client components only for interactivity.

```text
src/
├── app/              # Routes, metadata, API handlers
├── components/       # UI, sections, layout, SEO
├── content/          # Single source of truth (site, projects, skills, sections)
├── lib/              # Metadata, theme, env, validations, assets, security
├── styles/           # globals.css — design tokens, Tailwind v4
└── types/            # Shared TypeScript models
```

**Design identity:** “Signal Graph” — cool graphite surfaces, teal accent, light/dark/system theme.

**Key docs:** `docs/ARCHITECTURE.md`, `docs/CONTENT_MODEL.md`, `docs/DESIGN_SYSTEM.md`

---

## 3. Features

| Area | Routes / behavior |
| --- | --- |
| Home | Hero, tech strip, about, currently building, featured projects, experience, services, architecture, open source |
| About | `/about` |
| Projects | `/projects` — filters + cards |
| Project detail | `/projects/[slug]` — SSG for configured slugs |
| Experience | `/experience` — timeline |
| Services | `/services` |
| Case studies | `/case-studies` — index linking to project narratives |
| Resume | `/resume` — print / PDF download when `site.resumePath` set |
| Contact | `/contact` — validated form → `POST /api/contact` |
| Theme | System / light / dark, persisted, no-flash boot script |
| SEO | Per-route metadata, sitemap, robots, JSON-LD |
| Errors | Custom 404, route error boundary, loading skeletons |
| Design system | `/design-system` (noindex) |

**Content rule:** Sample projects marked `status: "example"`. No invented employers, metrics, or clients.

---

## 4. Tests

**Gate command:**

```bash
npm run test:all
```

| Layer | Tool | Count | Scope |
| --- | --- | --- | --- |
| Unit / component | Vitest + RTL | 25 | Validation, theme, filters, nav a11y, content helpers |
| End-to-end | Playwright | 19 | Navigation, smoke routes, projects, contact, theme, mobile menu, 404, resume |
| Lint | ESLint | — | Full codebase |
| Build | `next build` | — | TypeScript + static generation |

**Last audit:** All green (lint · 25 unit · build · 19 e2e).

See **`docs/TESTING.md`**, **`docs/QA.md`**.

---

## 5. Known limitations

1. **Owner content pending** — Name, email, social URLs, real projects, experience, resume PDF use placeholders or are unset.
2. **Contact form (dev)** — Without `CONTACT_FORM_ENDPOINT`, submissions log to server console only.
3. **Rate limit** — In-memory per instance; use platform/WAF limits at scale.
4. **No CAPTCHA / honeypot** — Add if spam becomes an issue.
5. **No CSP nonce strategy** — Add when third-party scripts are introduced.
6. **GitHub API** — Open-source section is manual content; `GITHUB_TOKEN` reserved for future adapter.
7. **Example projects** — Marked clearly; JSON-LD project schema skipped for examples.
8. **OG image** — Default SVG at `/og/default.svg`; replace with PNG/WebP for richer social previews.

---

## 6. Environment variables

### Public (safe in browser)

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL (https://…) |
| `NEXT_PUBLIC_SITE_NAME` | Optional | Brand / site name |
| `NEXT_PUBLIC_AUTHOR_NAME` | Optional | Display name override |

### Server-only (Vercel + `.env.local`)

| Variable | Required | Purpose |
| --- | --- | --- |
| `CONTACT_FORM_ENDPOINT` | For live contact | Webhook URL (HTTPS in production) |
| `CONTACT_FORM_ACCESS_KEY` | Optional | Bearer token for webhook |
| `GITHUB_TOKEN` | Optional | Future server-side GitHub adapter |

**Template:** `.env.example` (committed). **Never commit:** `.env`, `.env.local`.

---

## 7. Deployment instructions

### Flow

```text
Local → Git → GitHub → Vercel → Production
```

### Steps

1. Replace `PROJECT_CONTENT_TODO` fields in `src/content/`.
2. Copy `.env.example` → `.env.local` for local dev; set Vercel env vars for production.
3. Push to GitHub.
4. Import repo in Vercel (framework: **Next.js**, build: `npm run build`).
5. Set env vars for Production (and Preview if desired).
6. Deploy; verify `/`, `/sitemap.xml`, `/robots.txt`, contact form.
7. Optional: add custom domain; update `NEXT_PUBLIC_SITE_URL`.

### Commands

```bash
npm install
npm run dev          # http://localhost:3000
npm run build
npm run start
npm run test:all     # pre-deploy gate
```

See **`docs/DEPLOYMENT.md`** and root **`README.md`**.

---

## 8. SEO status

| Item | Status |
| --- | --- |
| Per-page `metadata` | Implemented (`src/lib/metadata.ts`) |
| Canonical URLs | From `NEXT_PUBLIC_SITE_URL` |
| Open Graph / Twitter | Implemented |
| JSON-LD (Person, WebSite) | Global; Project schema for non-example projects |
| Sitemap | `/sitemap.xml` |
| Robots | `/robots.txt` — disallows `/design-system` |
| Semantic headings | Single `h1` per page |

See **`docs/SEO.md`**.

---

## 9. Accessibility status

| Item | Status |
| --- | --- |
| Target | WCAG 2.2 AA where practical |
| Landmarks | Header, nav, main (`#main-content`), footer |
| Skip link | Focuses main content |
| Keyboard | Nav, menu, forms, dialogs |
| Reduced motion | CSS + `prefers-reduced-motion` |
| Forms | Labels, errors, live regions |
| Contrast | Light/dark token pairs |

See **`docs/ACCESSIBILITY.md`**.

---

## 10. Performance status

| Item | Status |
| --- | --- |
| Static / SSG routes | 18/18 pages pre-rendered; contact API dynamic |
| Image strategy | SVG placeholders; `ProjectImage` ready for AVIF/WebP |
| Code splitting | Home below-fold sections, projects showcase, architecture |
| Motion scope | Hero + architecture only (not global shell) |
| Fonts | `next/font` + `display: swap` |
| Lighthouse (local prod, audit) | Performance **91**, TBT 10ms, CLS 0 |

See **`docs/PERFORMANCE.md`**.

---

## 11. Dependencies

**Runtime (7):** `next`, `react`, `react-dom`, `clsx`, `tailwind-merge`, `lucide-react`, `motion`

**Policy:** Minimal deps; no unused packages. `npm audit` clean at audit time.

---

## 12. Sign-off checklist

Before presenting the site as a finished personal brand:

- [ ] Real name, email, and social links in `src/content/site.ts`
- [ ] Real projects replace or supplement examples
- [ ] Work experience and resume PDF added
- [ ] `NEXT_PUBLIC_SITE_URL` set to production domain
- [ ] `CONTACT_FORM_ENDPOINT` configured and tested
- [ ] `npm run test:all` passes on main branch
- [ ] Manual spot-check: mobile (320px), desktop, contact submit, theme toggle

---

## Related documents

| Doc | Topic |
| --- | --- |
| `docs/ARCHITECTURE.md` | System design, phase history |
| `docs/SECURITY.md` | Security controls |
| `docs/DEPLOYMENT.md` | Vercel setup |
| `docs/QA.md` | QA checklist |
| `docs/PROJECT_REQUIREMENTS.md` | Original requirements |
