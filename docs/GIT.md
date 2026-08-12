# Git & GitHub

> **Phase 34 complete.** Repository hygiene, commit conventions, and CI for pull requests.

## Tracked vs ignored

| Commit | Ignore |
| --- | --- |
| `README.md`, `docs/`, source, content, tests | `.env`, `.env.local`, `.env.*` (except `.env.example`) |
| `.env.example` (template only) | `.next/`, `out/`, `node_modules/` |
| `public/` assets (images, OG, resume) | Playwright reports, coverage |
| Config (`next.config.ts`, `playwright.config.ts`, etc.) | Keys, certs, credential JSON |
| `AGENTS.md` / agent rules (if present) | `.vercel`, `*.tsbuildinfo`, `next-env.d.ts` |

See root **`.gitignore`**. Never commit secrets or local env files.

## Commit message style

Use [Conventional Commits](https://www.conventionalcommits.org/) — short, imperative, scoped to one concern:

```text
feat: add project filter toolbar
feat: implement contact form validation
fix: close mobile menu on route change
perf: lazy-load home experience section
docs: add deployment guide
test: add Playwright smoke routes
chore: update dependencies
```

**Prefixes used in this project:**

| Prefix | When |
| --- | --- |
| `feat` | New user-facing feature or section |
| `fix` | Bug fix |
| `perf` | Performance improvement |
| `docs` | Documentation only |
| `test` | Tests only |
| `chore` | Tooling, deps, config (no behavior change) |
| `refactor` | Code change without feature/fix |

**Examples from the build phases:**

```text
feat: create portfolio foundation
feat: implement design system
feat: add hero section
feat: add project showcase
feat: add case studies
feat: add experience section
feat: add contact flow
perf: optimize portfolio performance
fix: resolve mobile navigation issue
docs: update deployment documentation
```

### Good practices

- One logical change per commit when possible.
- Run `npm run test:all` before pushing significant changes.
- Do not commit generated output (`.next`, test reports, local env).
- Do not commit `PROJECT_CONTENT_TODO` replacements with real secrets — use Vercel env vars for webhooks and tokens.

## GitHub workflow

### Push to GitHub

```bash
git add .
git commit -m "feat: describe your change"
git push -u origin main
```

### Connect Vercel

Import the GitHub repo in Vercel — see **`README.md`** and **`docs/DEPLOYMENT.md`**.

### CI (pull requests)

GitHub Actions runs on push/PR to `main` or `master`:

- `npm ci`
- Playwright Chromium install
- `npm run test:all` (lint, unit tests, production build, e2e)

Workflow file: **`.github/workflows/ci.yml`**

## Branch naming (optional)

| Pattern | Use |
| --- | --- |
| `main` | Production-ready default branch |
| `feat/short-description` | New features |
| `fix/short-description` | Bug fixes |
| `docs/short-description` | Documentation |

## Pre-push checklist

- [ ] No `.env.local` or keys staged
- [ ] `npm run test:all` passes locally
- [ ] Content changes use real facts only (no invented metrics/clients)
- [ ] Commit message follows convention above
