# Architecture

> System architecture and engineering decisions for the portfolio.

## Repository state (Phase 0)

- **Workspace:** `/Users/satyaranjanswain/Desktop/work/project/myPortfolio`
- **Initial discovery:** empty directory (no `package.json`, no `src/`, no Git)
- **After Phase 0:** Next.js scaffold + docs + Git initialized by `create-next-app`
- **Runtime:** Node.js v20.19.4, npm 10.8.2
- **Package manager:** npm (`package-lock.json`)
- **Scaffold:** Next.js App Router + TypeScript + Tailwind CSS v4 + ESLint (`src/` directory)
- **Installed versions:** `next@16.3.0`, `react@19.2.8`, `react-dom@19.2.8`, `typescript@^5`, `tailwindcss@^4`, `eslint-config-next@16.3.0`
- **Note:** `globals.css` lives at `src/styles/globals.css`. Phase 1 folder architecture is in place (`components/`, `content/`, `lib/`, `types/`, `styles/`).

## Phase 1 status

**Completed.** Content is separated from presentation.

| Area | Location | Notes |
| --- | --- | --- |
| Types | `src/types/index.ts` | Site, Project, Experience, Service, Contact, OpenSource |
| Site content | `src/content/site.ts` | Identity, availability, SEO (technologies re-exported from `skills.ts`) |
| Projects | `src/content/projects/` | Typed catalog + `getProjectBySlug` helpers |
| Case studies | `src/content/case-studies/` | Links to project slugs |
| Experience | `src/content/experience/` | Timeline stubs with `PROJECT_CONTENT_TODO` |
| Services | `src/content/services/` | Freelance service offerings |
| Open source | `src/content/open-source.ts` | Manual list; API-ready shape |
| Architecture diagram data | `src/content/architecture.ts` | Generalized production topology |
| Lib | `src/lib/{utils,metadata,constants,validations}.ts` | Shared helpers |
| UI folders | `src/components/*` | Empty barrels; filled in later phases |
| Routes | App Router stubs for all primary pages + `/projects/[slug]` | Content-backed |
| SEO files | `sitemap.ts`, `robots.ts` | Wired to site URL + project slugs |

**Adding a project:** edit `src/content/projects/index.ts` (and optional assets under `public/images/projects/`). List + detail routes pick it up via helpers — no UI rewrite required.

## Phase 2 status

**Completed.** Design system identity **Signal Graph** is live.

| Area | Location |
| --- | --- |
| Tokens / themes | `src/styles/globals.css` |
| Fonts | Plus Jakarta Sans + JetBrains Mono in `src/app/layout.tsx` |
| UI primitives | `src/components/ui/*` |
| Showcase | `/design-system` (noindex) |
| Helpers | `clsx` + `tailwind-merge` via `cn()`; `lucide-react` icons |

## Phase 3 status

**Completed.** Global application shell is shared from the root layout.

| Area | Location |
| --- | --- |
| Site shell | `src/components/layout/site-shell.tsx` |
| Sticky header | `src/components/layout/site-header.tsx` |
| Mobile nav | `src/components/navigation/mobile-nav.tsx` |
| Theme toggle | `src/components/navigation/theme-toggle.tsx` + `src/lib/theme.ts` |
| Footer | `src/components/layout/site-footer.tsx` |

Header: logo/name, primary links, Resume, Contact, theme control, accessible hamburger menu (Escape, focus return, scroll lock, closes on route change).

## Phase 4 status

**Completed.** Home hero is content-driven from `src/content/site.ts`.

| Area | Location |
| --- | --- |
| Hero section | `src/components/hero/hero-section.tsx` |
| CTAs / socials | `src/components/hero/hero-actions.tsx` |
| Availability | `src/components/hero/hero-availability.tsx` |
| Atmosphere | `src/components/hero/hero-background.tsx` |

Behavior: Download Resume and social icons render only when configured; availability indicator respects `availability.isAvailable`.

## Phase 5 status

**Completed.** Compact technology trust strip after the hero.

| Area | Location |
| --- | --- |
| Technology strip | `src/components/ui/technology-strip.tsx` |
| Data source | `src/content/skills.ts` → `site.technologies` |

Mobile: CSS horizontal scroll with edge fade (no JS). Desktop: wrapping mono labels with separators.

## Phase 6 status

**Completed.** About section is content-driven and shared by home + `/about`.

| Area | Location |
| --- | --- |
| About content | `src/content/about.ts` |
| About section | `src/components/about/about-section.tsx` |
| Focus cards | `src/components/about/about-focus-card.tsx` |

Focus areas: Backend Engineering, AI Engineering, Product Development. No invented achievements.

## Phase 7 status

**Completed.** Premium project showcase with accessible category filters.

| Area | Location |
| --- | --- |
| Project card | `src/components/projects/project-card.tsx` |
| Filters | `src/components/projects/project-filters.tsx` |
| Showcase | `src/components/projects/project-showcase.tsx` |
| Featured section | `src/components/projects/featured-projects-section.tsx` |

Categories: All, AI, SaaS, Backend, Web, Mobile, Automation. Unavailable GitHub/demo links stay hidden.

## Phase 8 status

**Completed.** Project detail / case-study pages are fully structured.

| Area | Location |
| --- | --- |
| Detail page | `src/app/projects/[slug]/page.tsx` |
| Detail layout | `src/components/projects/project-detail.tsx` |
| Header + breadcrumb | `project-header.tsx`, `ui/breadcrumb.tsx` |
| Architecture diagram | `project-architecture-diagram.tsx` |
| Case studies index | `src/app/case-studies/page.tsx` |

Sections: Overview, Problem, Solution, Features, Architecture, Stack, Implementation, Challenges, Decisions, Results, Screenshots, Links, Next Steps.

## Phase 9 status

**Completed.** Experience timeline with semantic markup and reduced-motion-safe scroll reveal.

| Area | Location |
| --- | --- |
| Experience content | `src/content/experience/index.ts` |
| Section | `src/components/experience/experience-section.tsx` |
| Timeline | `src/components/experience/experience-timeline.tsx` |
| Timeline item | `src/components/ui/timeline-item.tsx` |
| Scroll reveal | `src/components/animations/scroll-reveal.tsx` |

## Phase 10 status

**Completed.** Freelance services section with CTA.

| Area | Location |
| --- | --- |
| Services content | `src/content/services/index.ts` |
| Section | `src/components/services/services-section.tsx` |
| Service card | `src/components/services/service-card.tsx` |
| CTA | `src/components/services/services-cta.tsx` |

## Phase 11 status

**Completed.** Interactive generalized architecture showcase on the homepage.

| Area | Location |
| --- | --- |
| Architecture data | `src/content/architecture.ts` |
| Diagram | `src/components/architecture/architecture-diagram.tsx` |
| Section | `src/components/architecture/architecture-showcase-section.tsx` |

Labeled as generalized (not a client-specific claim). Hover/focus updates component explanations.

## Phase 12 status

**Completed.** GitHub / open-source section with provider architecture.

| Area | Location |
| --- | --- |
| Manual content | `src/content/open-source.ts` |
| Providers | `src/lib/open-source/*` |
| UI | `src/components/open-source/*` |

UI consumes `OpenSourceRepo[]` only. Switch `openSourceConfig.source` to `github-api` after implementing the server-side provider — no UI rewrite required. No token required for manual public repo display.

## Phase 13 status

**Completed.** Compact “Currently building” dashboard on the homepage.

| Area | Location |
| --- | --- |
| Content | `site.currentlyBuilding` in `src/content/site.ts` |
| Section | `src/components/currently-building/currently-building-section.tsx` |

Statuses: active / paused / planned. Edit content only — do not invent progress.

## Phase 14 status

**Completed.** Data-driven resume page with print styles.

| Area | Location |
| --- | --- |
| Resume extras | `src/content/resume.ts` (skill groups from `skills.ts`) |
| Document UI | `src/components/resume/resume-document.tsx` |
| Actions | `src/components/resume/resume-actions.tsx` |
| Route | `src/app/resume/page.tsx` |

Download PDF shows only when `site.resumePath` is set. Education/certifications render only when provided. Use Print / Save as PDF for browser printing.

## Phase 15 status

**Completed.** Accessible contact form with provider-ready API route.

| Area | Location |
| --- | --- |
| Form UI | `src/components/contact/contact-form.tsx` |
| Page section | `src/components/contact/contact-section.tsx` |
| API | `src/app/api/contact/route.ts` |
| Providers | `src/lib/contact/*` |

Client + server validation. Secrets stay in `CONTACT_FORM_ENDPOINT` / `CONTACT_FORM_ACCESS_KEY` (never `NEXT_PUBLIC_*`). Without an endpoint, submissions use the console provider.

## Phase 16 status

**Completed.** Premium footer in the global shell.

| Area | Location |
| --- | --- |
| Footer | `src/components/layout/site-footer.tsx` |

Includes name, tagline, navigate + connect links, socials/email when configured, copyright, optional privacy (`site.privacyHref`), and a Built with line. Kept intentionally uncluttered.

## Phase 17 status

**Completed.** Selective Motion (`motion` / Framer Motion) with reduced-motion fallbacks.

| Area | Location |
| --- | --- |
| Tokens | `src/components/animations/motion-tokens.ts` |
| Hero entrance | `hero-entrance.tsx` → `HeroSection` |
| Section / timeline reveal | `scroll-reveal.tsx` |
| Card hover lift | `hover-lift.tsx` |
| Nav underline | `NavItem` `layoutId` |
| Mobile menu | `mobile-nav.tsx` `AnimatePresence` |
| Dialog | `ui/dialog.tsx` |
| Architecture detail | `architecture-diagram.tsx` |

Rules: short durations, no content jump, decorative motion off when `prefers-reduced-motion`.

## Phase 18 status

**Completed.** Responsive pass across phone → desktop breakpoints.

| Area | Changes |
| --- | --- |
| Global | `overflow-x: clip`, responsive section tokens, `img`/`code` overflow rules |
| Header / nav | Brand truncate, 44px touch targets, mobile safe-area padding |
| Typography | Smaller base heading scale on narrow viewports |
| CTAs | Full-width buttons below `sm` (hero, contact, services, resume, project header) |
| Footer | 3-column layout from `lg` (was `md`) |
| Filters | Edge-to-edge horizontal scroll on mobile |
| Dialog | Max height + scroll on small screens |

See `docs/RESPONSIVE.md` for breakpoint checklist.

## Phase 19 status

**Completed.** WCAG 2.2 AA-oriented accessibility pass.

| Area | Changes |
| --- | --- |
| Focus trap | `src/lib/use-focus-trap.ts` → dialog + mobile menu |
| Contact form | Required announcements, first-error focus, alert/status roles |
| Headings | `/about` uses `h1` via `headingAs` |
| Filters | Semantic `fieldset`/`legend` instead of `role="toolbar"` |
| Tooltips | `aria-describedby` on focusable trigger |
| Dialog | Non-focusable backdrop, trapped tab order |

See `docs/ACCESSIBILITY.md` for the full checklist.

## Phase 20 status

**Completed.** SEO metadata, sitemap, robots, and JSON-LD.

| Area | Location |
| --- | --- |
| Page metadata | `src/lib/metadata.ts` (`createPageMetadata`, canonical, OG, Twitter) |
| JSON-LD builders | `src/lib/json-ld.ts` |
| Script components | `src/components/seo/` |
| Sitemap | `src/app/sitemap.ts` |
| Robots | `src/app/robots.ts` (disallows `/design-system`) |

Person + WebSite schema on every page; project schema only for non-example, finalized projects. See `docs/SEO.md`.

## Phase 21 status

**Completed.** Performance pass — smaller client bundles, image optimization, code splitting.

| Area | Changes |
| --- | --- |
| Scroll reveal | CSS + IO (removed Motion from all sections) |
| Cards | CSS hover lift; removed `HoverLift` wrapper |
| Nav | CSS underline (removed Motion from `NavItem`) |
| Images | `ProjectImage` with `next/image` for raster |
| Code split | Home below-fold sections + projects showcase + arch diagrams |
| Config | AVIF/WebP in `next.config.ts` |

Motion remains on hero entrance and architecture diagrams only. See `docs/PERFORMANCE.md`.

## Phase 22 status

**Completed.** Security baseline for env handling, contact API, and HTTP headers.

| Area | Location |
| --- | --- |
| Server env helpers | `src/lib/env.ts` |
| Rate limit | `src/lib/security/rate-limit.ts` |
| Contact hardening | `src/app/api/contact/route.ts` |
| Input limits | `src/lib/validations.ts`, `src/lib/constants.ts` |
| Security headers | `next.config.ts` |
| Git / env template | `.gitignore`, `.env.example` |

See `docs/SECURITY.md`.

## Phase 23 status

**Completed.** Friendly Next.js error, not-found, and loading states.

| File | Purpose |
| --- | --- |
| `src/app/error.tsx` | Route error boundary with retry (no stack traces shown) |
| `src/app/not-found.tsx` | Custom 404 with navigation actions |
| `src/app/loading.tsx` | Global route loading skeleton |
| `src/app/projects/loading.tsx` | Projects route loading (dynamic showcase) |
| `src/components/errors/*` | Shared page status + loading primitives |
| Contact form | “Try again” + “Clear form” on submission errors |

## Phase 24 status

**Completed.** Content management polish — single source of truth under `src/content/`.

| Area | Location |
| --- | --- |
| Barrel exports | `src/content/index.ts` |
| Skills (tech strip + resume) | `src/content/skills.ts` |
| Section / page headings | `src/content/sections.ts` |
| Read helpers | `src/lib/content.ts` |
| UI wiring | Sections and pages consume heading getters — no hardcoded portfolio copy in components |

**Owner workflow:** edit `site.ts` (identity), `skills.ts` (stack), `sections.ts` (headings), and domain files (`projects/`, `experience/`, etc.). Rebuild to publish.

See `docs/CONTENT_MODEL.md`.

## Phase 25 status

**Completed.** Professional sample content grounded in real expertise areas — clearly marked as editable examples.

| Area | What changed |
| --- | --- |
| Projects | Full illustrative narratives (problem → architecture → decisions) for three example projects; `status: "example"` + `contentStatus: "PROJECT_CONTENT_TODO"` preserved |
| Case studies | Summaries aligned with project samples |
| Experience | Single template entry — no invented employers or metrics |
| Site copy | Summary, highlight, SEO description, and currently-building labels polished |
| CTAs | `src/content/cta.ts` — services conversion copy |

**Integrity rules kept:** no fake GitHub/demo links, no invented results/metrics, factual fields remain `PROJECT_CONTENT_TODO` or explicit placeholders until owner supplies data.

See `docs/CONTENT_MODEL.md` → Sample content.

## Phase 26 status

**Completed.** Usability-focused micro-interactions — no decorative gimmicks.

| Interaction | Implementation |
| --- | --- |
| Button hover / press | Lift + shadow on `buttonVariants`; reduced-motion safe |
| Link underline | `.link-underline` utility + `TextLink` component |
| Card elevation | Interactive cards: hover lift, border accent, shadow |
| Icon transitions | `.icon-hover` on social/copy controls; service icon scale |
| Nav active state | Underline (desktop) + pill background (mobile) |
| Scroll progress | `ScrollProgress` bar at viewport top |
| Copy email + toast | `CopyEmailButton`, `EmailWithCopy`, `ToastProvider` |
| Section navigation | `scroll-mt` on sections, `HashScroll`, `scroll-behavior: smooth` |

Shell wiring: `MicroInteractionsShell` wraps header, content, and footer.

See `docs/DESIGN_SYSTEM.md` → Motion.

## Phase 27 status

**Completed.** Dark/light mode with system default, manual toggle, persistence, and flash-free boot.

| Requirement | Implementation |
| --- | --- |
| System theme on first load | Default preference `"system"`; boot script resolves OS |
| Manual selection | Header `ThemeToggle` cycles system → light → dark |
| Persist preference | `localStorage.theme` |
| No flash | Inline script in `<head>` before body paint |
| Component support | OKLCH tokens; Tailwind `dark:` uses `.dark` class; placeholder images tuned |

Central module: `src/lib/theme.ts`. Full notes: `docs/THEMING.md`.

## Phase 28 status

**Completed.** Public asset layout, placeholders, and optimized image pipeline.

| Area | Location |
| --- | --- |
| Directory layout | `public/images/{projects,profile,social,case-studies}`, `public/og`, `public/icons`, `public/resume` |
| Paths & dimensions | `src/lib/assets.ts` |
| Components | `ProjectImage` (variants), `ProfileImage` |
| Placeholders | SVG files per folder; dark-mode tuned |
| Config | `next.config.ts` image sizes + AVIF/WebP |
| Default OG | `site.seo.ogImage` → `/og/default.svg` |

See `docs/ASSETS.md`.

## Phase 29 status

**Completed.** Automated tests for critical user-facing behavior.

| Suite | Command | Coverage |
| --- | --- | --- |
| Vitest + RTL | `npm run test` | Validation, theme, project filters, nav a11y, content helpers |
| Playwright | `npm run test:e2e` | Navigation, projects, contact validation, theme, mobile menu |

See `docs/TESTING.md`.

## Phase 30 status

**Completed.** Full QA pass — automated gates green, skip-link focus fixed, route smoke tests added.

| Deliverable | Location |
| --- | --- |
| QA checklist | `docs/QA.md` |
| Full test gate | `npm run test:all` |
| `MainContent` landmark | `src/components/layout/main-content.tsx` |
| E2e smoke / 404 / resume | `e2e/smoke.spec.ts`, `not-found.spec.ts`, `resume.spec.ts` |

## Phase 31 status

**Completed.** Production performance audit — Motion removed from shell, extra home code-splitting, dead code removed.

| Deliverable | Location |
| --- | --- |
| Performance audit | `docs/PERFORMANCE.md` |
| Mobile nav (CSS, no Motion) | `src/components/navigation/mobile-nav.tsx` |
| Reduced-motion hook | `src/lib/use-prefers-reduced-motion.ts` |
| Home code split | `src/app/page.tsx` (experience, building, OSS) |
| Removed dead code | `hover-lift.tsx` |

Motion runtime isolated to hero + architecture chunks (~134 KB lazy chunk). See `docs/PERFORMANCE.md`.

## Phase 32 status

**Completed.** Security and repository audit — no secrets in repo, dependencies clean, production audit document created.

| Deliverable | Location |
| --- | --- |
| Final production audit | `docs/FINAL_PRODUCTION_AUDIT.md` |
| Security baseline | `docs/SECURITY.md` (Phase 22) |
| Env template | `.env.example` |
| Git hygiene | `.gitignore` |

Audit results: 0 npm vulnerabilities; server secrets server-only; external links use `noopener noreferrer`; contact API rate-limited and validated.

## Phase 33 status

**Completed.** Vercel deployment readiness — production README, deployment doc, Node 20 engine.

| Deliverable | Location |
| --- | --- |
| README (install, deploy, content) | `README.md` |
| Deployment guide | `docs/DEPLOYMENT.md` |
| Node engine | `package.json` `engines.node >= 20` |
| Env template | `.env.example` |

Deploy flow: GitHub → Vercel import → set env vars → `npm run build` (automatic). No code changes required beyond content.

## Phase 34 status

**Completed.** GitHub / Git hygiene — ignore rules, commit conventions, CI workflow.

| Deliverable | Location |
| --- | --- |
| Git guide & commit style | `docs/GIT.md` |
| CI workflow | `.github/workflows/ci.yml` |
| Ignore rules | `.gitignore` |
| Env template | `.env.example` |
| README | `README.md` |

CI runs `npm run test:all` on push/PR to `main` or `master`.

## Phase 35 status

**Completed.** Final UX review across recruiter, client, CTO, interviewer, and mobile personas — usability fixes applied.

| Deliverable | Location |
| --- | --- |
| UX review document | `docs/UX_REVIEW.md` |
| Home section order | Featured projects elevated |
| Hero CTAs | `hero-actions.tsx` |
| Placeholder filtering | `src/lib/utils.ts`, `project-detail.tsx` |
| Sample content cleanup | `src/content/projects/index.ts` |

## Preferred stack

| Layer | Choice | Rationale |
| --- | --- | --- |
| Framework | Next.js (App Router) | SSR/SSG, SEO, Vercel-native, RSC |
| Language | TypeScript | Content + UI type safety |
| UI | React | Ecosystem + RSC |
| Styling | Tailwind CSS | Tokenized design system, speed |
| Lint | ESLint | Consistency with Next defaults |
| Motion | Framer Motion | Selective micro-interactions |
| Icons | Lucide React | Clean, consistent icon set |
| Content | Typed TS modules + MDX where useful | Easy edits; case studies as needed |
| Deploy | GitHub + Vercel | Free, zero-ops for static/SSR portfolio |

### Dependencies policy

Install only what is needed for the current phase. Defer Vitest/Playwright/MDX/`next-themes`/form providers until the phase that requires them.

**Phase 0 / scaffold core:** `next`, `react`, `react-dom`, TypeScript, Tailwind, ESLint.

**Planned (later phases):** validation (`zod` if form schemas warrant it), MDX packages for case studies.

**Phase 29 added:** Vitest, React Testing Library, Playwright — see `docs/TESTING.md`.

**Phase 2 added:** `clsx`, `tailwind-merge`, `lucide-react` (brand icons for GitHub/LinkedIn use local SVGs — Lucide no longer exports those brands).

**Phase 17 added:** `motion` (Framer Motion) for selective micro-interactions.


## Target source layout

```text
src/
├── app/                    # Routes (App Router)
│   ├── layout.tsx
│   ├── page.tsx
│   ├── about/
│   ├── projects/
│   ├── case-studies/
│   ├── services/
│   ├── experience/
│   ├── contact/
│   ├── resume/
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── hero/
│   ├── projects/
│   ├── experience/
│   ├── services/
│   ├── case-studies/
│   ├── contact/
│   ├── ui/
│   └── animations/
├── content/                # Single source of truth
│   ├── index.ts
│   ├── skills.ts
│   ├── sections.ts
│   ├── projects/
│   ├── case-studies/
│   ├── experience/
│   ├── services/
│   └── site.ts
├── lib/
│   ├── content.ts
│   ├── utils.ts
│   ├── metadata.ts
│   ├── constants.ts
│   └── validations.ts
├── styles/
│   └── globals.css
└── types/
    └── index.ts
```

Public assets:

```text
public/
├── images/{projects,profile,social,case-studies}/
├── icons/
└── resume/
```

## Architectural decisions

### 1. Content separated from presentation

UI components consume typed content from `src/content/*`. Adding a project means updating content data (and optional assets)—not rewriting cards.

### 2. Server Components by default

Use Client Components only for interactivity (theme toggle, mobile menu, filters, form state, motion). Keeps JS payload small.

### 3. Routes mirror IA

Dedicated routes for About, Projects, Experience, Services, Case Studies, Contact, Resume. Home composes featured sections.

### 4. Forms without secrets in the client

Contact form validates client-side; submission goes through a server route or third-party endpoint configured via env vars. No API keys in `NEXT_PUBLIC_*`.

### 5. GitHub section API-ready

UI consumes a stable `OpenSourceRepo[]` shape from content/adapters. Manual data first; optional GitHub API adapter later without UI rewrite.

### 6. SEO as configuration

Site URL, name, and author from env + `site` content. Metadata helpers centralize titles, OG, Twitter, JSON-LD.

### 7. Security baseline

- `.gitignore` excludes `.env*` secrets (keep `.env.example`)
- No credentials in repo
- External links use `rel` appropriately (`noopener` where needed)

## Environment variables (planned)

```env
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_SITE_NAME=
NEXT_PUBLIC_AUTHOR_NAME=
# Optional later:
# CONTACT_FORM_ENDPOINT=
# GITHUB_TOKEN=   # server-only if private API ever needed
```

## Quality gates (every phase)

1. Run app
2. Typecheck / lint
3. Responsive smoke check
4. Accessibility sanity (keyboard, focus, labels)
5. No broken links / console errors
6. Update docs when decisions change

## Out of scope for architecture v1

- CMS / database
- Auth
- Analytics SDKs (optional later)
- Mandatory GitHub token for public repos
