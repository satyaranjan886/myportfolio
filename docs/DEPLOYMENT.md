# Deployment

> **Phase 33 complete.** Deployable on Vercel without code changes — env vars and content only.  
> Quick start: see root **`README.md`**.

## Target flow

```text
Local development
  → Git commit
  → Push to GitHub
  → Vercel project linked to repo
  → Production URL
```

## Prerequisites

- Node.js 20+
- GitHub account + repository
- Vercel account (Hobby / free tier is sufficient)

## Local commands

```bash
npm install
npm run dev      # development — http://localhost:3000
npm run build    # production build
npm run start    # serve production build locally
npm run lint     # ESLint
npm run test:all # pre-deploy gate (lint + unit + build + e2e)
```

Copy `.env.example` → `.env.local` before local dev.

## Environment variables

Set in Vercel **Project Settings → Environment Variables** (and locally in `.env.local`, never committed):

| Variable | Public? | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical site URL (`https://…`) |
| `NEXT_PUBLIC_SITE_NAME` | Yes | Site / brand name |
| `NEXT_PUBLIC_AUTHOR_NAME` | Yes | Author display name |
| `CONTACT_FORM_ENDPOINT` | **No** | Contact webhook URL |
| `CONTACT_FORM_ACCESS_KEY` | **No** | Optional webhook bearer token |
| `GITHUB_TOKEN` | **No** | Server-only; future GitHub API adapter |

See `docs/SECURITY.md` and `docs/FINAL_PRODUCTION_AUDIT.md`.

## Vercel setup

1. Push repo to GitHub.
2. Import project in [Vercel](https://vercel.com/new); framework preset **Next.js**.
3. Root directory: repository root.
4. Build command: `npm run build` (default).
5. Output: Next.js default (no static export).
6. Add env vars for **Production** (and **Preview** if desired).
7. Deploy. Confirm homepage, `/sitemap.xml`, `/robots.txt`, contact form (with webhook).
8. Optional: custom domain → update `NEXT_PUBLIC_SITE_URL` → redeploy.

No `vercel.json` required — Next.js is auto-detected.

## Content updates after deploy

Edit files under `src/content/` → commit → push → Vercel redeploys automatically.

See `README.md` (Adding a project / Adding a case study) and `docs/CONTENT_MODEL.md`.

## Domains

- Default: `*.vercel.app`
- Custom domain: Vercel Domains tab; set `NEXT_PUBLIC_SITE_URL` to match.

## Rollback

Vercel **Deployments** → promote a previous successful deployment.

## Notes

- No Docker required for Vercel hosting.
- Next.js Image optimization runs on Vercel automatically.
- Do not commit `.env`, `.env.local`, or credential files.
- Resume PDF: place at `public/resume/resume.pdf` and set `site.resumePath` in `src/content/site.ts`.
