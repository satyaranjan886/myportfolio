# Portfolio — Python · AI/LLM · Full-Stack Developer

Production-grade personal developer portfolio built with **Next.js 16** (App Router), **TypeScript**, and **Tailwind CSS v4**. Content lives in typed modules under `src/content/` so you can update copy, projects, and experience without touching UI components.

Design system: **Signal Graph** — cool graphite surfaces with a restrained teal accent, light/dark/system theme, and selective motion.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, RSC) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + CSS design tokens |
| Motion | [Motion](https://motion.dev) (hero + architecture diagrams only) |
| Icons | [Lucide React](https://lucide.dev) |
| Testing | Vitest + React Testing Library, Playwright |
| Deploy | [Vercel](https://vercel.com) (free tier) + GitHub |

---

## Prerequisites

- **Node.js 20+**
- **npm** (or compatible package manager)
- Git + GitHub account (for deployment)
- Vercel account (free Hobby tier)

---

## Local installation

```bash
git clone <your-repo-url>
cd myPortfolio
npm install
cp .env.example .env.local
```

Edit `.env.local` with your site URL and name (see [Environment variables](#environment-variables)).

---

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The dev server hot-reloads on file changes.

Other useful commands:

```bash
npm run lint          # ESLint
npm run test          # Vitest (unit + component)
npm run test:e2e      # Playwright end-to-end
npm run test:all      # lint + test + build + e2e (pre-deploy gate)
```

First-time Playwright setup:

```bash
npx playwright install chromium
```

---

## Production build

```bash
npm run build
npm run start
```

Serves the optimized production build at [http://localhost:3000](http://localhost:3000).

---

## Environment variables

Copy `.env.example` to `.env.local` for local development. Set the same variables in **Vercel → Project Settings → Environment Variables** for production.

### Public (safe in the browser)

| Variable | Example | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://yourdomain.com` | Canonical URL for metadata, sitemap, JSON-LD |
| `NEXT_PUBLIC_SITE_NAME` | `Your Name` | Site / brand name |
| `NEXT_PUBLIC_AUTHOR_NAME` | `Your Name` | Display name override |

### Server-only (never prefix with `NEXT_PUBLIC_`)

| Variable | Purpose |
| --- | --- |
| `CONTACT_FORM_ENDPOINT` | Webhook URL for contact form (HTTPS required in production) |
| `CONTACT_FORM_ACCESS_KEY` | Optional bearer token for the webhook |
| `GITHUB_TOKEN` | Optional — future server-side GitHub API adapter |

Without `CONTACT_FORM_ENDPOINT`, contact submissions log to the server console (fine for local dev).

See also: [`docs/SECURITY.md`](docs/SECURITY.md), [`docs/FINAL_PRODUCTION_AUDIT.md`](docs/FINAL_PRODUCTION_AUDIT.md).

---

## Deployment (Vercel)

No code changes are required beyond content and env vars. Vercel detects Next.js automatically.

```text
Local development
  → git commit
  → push to GitHub
  → Vercel project linked to repo
  → production URL (*.vercel.app or custom domain)
```

### Steps

1. Push this repository to GitHub.
2. In [Vercel](https://vercel.com/new), **Import** the GitHub repository.
3. Framework preset: **Next.js** (default).
4. Root directory: repository root.
5. Build command: `npm run build` (default).
6. Add environment variables for **Production** (and Preview if you want preview URLs).
7. Deploy.
8. Verify: homepage, [`/sitemap.xml`](http://localhost:3000/sitemap.xml), [`/robots.txt`](http://localhost:3000/robots.txt), contact form (with webhook configured).

### Custom domain

Add a domain in Vercel → Domains, then set `NEXT_PUBLIC_SITE_URL` to your `https://` production URL and redeploy.

### Rollback

Use the Vercel Deployments UI to promote a previous successful deployment.

More detail: [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md), [`docs/GIT.md`](docs/GIT.md).

---

## Editing content

All portfolio facts live under **`src/content/`**. UI components read from these files — do not hardcode copy in JSX.

| What to edit | File |
| --- | --- |
| Name, email, socials, SEO, availability | `src/content/site.ts` |
| About section | `src/content/about.ts` |
| Skills & tech strip | `src/content/skills.ts` |
| Page / section headings | `src/content/sections.ts` |
| Work experience | `src/content/experience/index.ts` |
| Services | `src/content/services/index.ts` |
| Open source repos | `src/content/open-source.ts` |
| Resume extras | `src/content/resume.ts` |

Replace `PROJECT_CONTENT_TODO` placeholders with real values before presenting the site as your personal brand. Do not invent employers, clients, or metrics.

After editing content: commit → push → Vercel redeploys automatically.

Full content model: [`docs/CONTENT_MODEL.md`](docs/CONTENT_MODEL.md).

---

## Adding a project

1. Open **`src/content/projects/index.ts`**.
2. Add a new object to the `projects` array with a unique **`slug`** (URL-safe, e.g. `my-api-platform`).
3. Required fields: `slug`, `name`, `shortDescription`, `problem`, `category`, `type`, `status`, `technologies`, `links`, `featured`, `contentStatus`.
4. Set `status: "shipped"` (or `"in-progress"`) and `contentStatus: "final"` when the entry is real work.
5. Optional detail fields: `overview`, `architecture`, `implementation`, `challenges`, `decisions`, `results`, `screenshots`.
6. Add an image under `public/images/projects/` (or use the placeholder via `assetPaths.images.projects.forSlug(slug)` from `src/lib/assets.ts`).
7. Set `links.github` / `links.live` only when real URLs exist — the UI hides missing links.

The route **`/projects/[slug]`** is generated at build time from all slugs (`generateStaticParams`). Rebuild or redeploy after adding a project.

Example minimal entry:

```ts
{
  slug: "my-saas-app",
  name: "My SaaS App",
  shortDescription: "One-line summary for cards and SEO.",
  problem: "What problem this project addressed.",
  category: ["SaaS", "Backend"],
  type: "SaaS",
  status: "shipped",
  technologies: ["Python", "FastAPI", "PostgreSQL"],
  links: { github: "https://github.com/you/repo", live: "https://app.example.com" },
  featured: true,
  contentStatus: "final",
  image: {
    src: assetPaths.images.projects.forSlug("my-saas-app"),
    alt: "Screenshot of My SaaS App",
  },
}
```

Place a WebP/PNG at `public/images/projects/my-saas-app.webp` when ready.

---

## Adding a case study

Case studies are indexed at **`/case-studies`** and render as engineering narratives on the linked **project detail page**.

1. Ensure the project exists in **`src/content/projects/index.ts`** with narrative fields filled in (`overview`, `implementation`, `challenges`, etc.).
2. Open **`src/content/case-studies/index.ts`**.
3. Add an entry linking to the project:

```ts
{
  slug: "my-saas-app",           // usually matches project slug
  projectSlug: "my-saas-app",
  title: "My SaaS App",
  summary: "Short blurb for the case studies index.",
  contentStatus: "final",
}
```

4. Optionally set `links.caseStudy: "/projects/my-saas-app"` on the project.

There is no separate case-study route — depth lives on `/projects/[slug]`.

---

## Project structure

```text
src/
├── app/              # Routes, API, metadata
├── components/       # UI, sections, layout
├── content/          # Portfolio data (edit here)
├── lib/              # Theme, metadata, validations, assets
├── styles/           # globals.css — design tokens
└── types/            # TypeScript models

docs/                 # Architecture, SEO, security, QA, etc.
e2e/                  # Playwright tests
public/               # Static assets (images, OG, resume PDF)
```

---

## Documentation

| Document | Topic |
| --- | --- |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | System design |
| [`docs/CONTENT_MODEL.md`](docs/CONTENT_MODEL.md) | Content types |
| [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) | Vercel setup |
| [`docs/GIT.md`](docs/GIT.md) | Git hygiene & commit conventions |
| [`docs/FINAL_PRODUCTION_AUDIT.md`](docs/FINAL_PRODUCTION_AUDIT.md) | Pre-launch checklist |
| [`docs/TESTING.md`](docs/TESTING.md) | Test commands |
| [`docs/SECURITY.md`](docs/SECURITY.md) | Env and API security |

---

## License

Private portfolio project — all rights reserved unless you add an open-source license.
