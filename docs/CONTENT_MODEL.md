# Content Model

> Typed content contracts. UI must not hardcode portfolio facts.

**Phase 24 complete.** All section headings, skills, and domain data live under `src/content/`. Import from `@/content` or domain modules — not from UI components.

**Phase 25 complete.** Sample projects, case studies, and experience template use professional illustrative copy grounded in real expertise. Example entries stay marked (`status: "example"`, `contentStatus: "PROJECT_CONTENT_TODO"`) — not presented as shipped client work.

## Principles

1. **Single source of truth** under `src/content/` (+ `src/types/`).
2. **TypeScript-first** for structured data; MDX optional for long-form case studies.
3. **Editable without UI rewrites** — name, bio, socials, skills, projects, experience, services, availability, email, resume, SEO, section headings.
4. **Honesty markers** — unknown or pending facts use `PROJECT_CONTENT_TODO` (or equivalent flags), never invented as real.

## File map

| Concern | File |
| --- | --- |
| Barrel exports | `src/content/index.ts` |
| Site identity | `src/content/site.ts` |
| Skills & tech strip | `src/content/skills.ts` |
| Section / page headings | `src/content/sections.ts` |
| About | `src/content/about.ts` |
| Projects | `src/content/projects/index.ts` |
| Case studies | `src/content/case-studies/index.ts` |
| Experience | `src/content/experience/index.ts` |
| Services | `src/content/services/index.ts` |
| Open source | `src/content/open-source.ts` |
| Architecture diagram | `src/content/architecture.ts` |
| Resume extras | `src/content/resume.ts` |
| CTAs | `src/content/cta.ts` |
| Read helpers | `src/lib/content.ts` |
| Asset paths & dimensions | `src/lib/assets.ts` |
| Shared types | `src/types/index.ts` |

## Core entities

### Site (`site.ts`)

```ts
SiteConfig {
  name: string                    // PROJECT_CONTENT_TODO until provided
  title: string                   // professional headline
  tagline: string
  summary: string
  highlight: string               // hero stack / focus line
  email: string                   // PROJECT_CONTENT_TODO
  availability: {
    isAvailable: boolean
    label: string                 // e.g. "Available for freelance projects"
  }
  social: {
    github?: string
    linkedin?: string
    email?: string
  }
  location?: string
  resumePath?: string             // e.g. /resume/resume.pdf
  privacyHref?: string            // optional Privacy link in footer
  seo: {
    titleTemplate: string
    defaultDescription: string
    ogImage?: string
  }
  currentlyBuilding: Array<{
    id: string
    label: string
    category: string
    status: "active" | "paused" | "planned"
  }>
  technologies: string[]          // derived from skills.ts — do not duplicate lists
}
```

### Skills (`skills.ts`)

Single source for the home technology strip and resume skill groups.

```ts
SkillGroup { label: string; skills: string[] }
technologies: string[]            // flat, de-duplicated from skillGroups
```

### Section headings (`sections.ts`)

Eyebrow, title, and description for home sections and dedicated pages (projects, experience, services, contact, resume, case studies, open source, architecture, currently building, tech strip label). UI components call getters such as `getProjectsFeaturedHeading()` — do not hardcode copy in JSX.

### About (`about.ts`)

```ts
AboutContent {
  eyebrow: string
  title: string
  paragraphs: string[]
  approachTitle: string
  approach: string
  focusAreas: AboutFocusArea[]
  contentStatus: "final" | "PROJECT_CONTENT_TODO"
}
```

### Project

```ts
Project {
  slug: string
  name: string
  shortDescription: string
  problem: string
  solution?: string
  features?: string[]
  category: ProjectCategory[]     // AI | SaaS | Backend | Web | Mobile | Automation
  type: string                    // e.g. "SaaS", "Open Source"
  status: "shipped" | "in-progress" | "archived" | "example"
  technologies: string[]
  links: {
    github?: string
    live?: string
    caseStudy?: string
  }
  image?: { src: string; alt: string }
  featured: boolean
  contentStatus: "final" | "PROJECT_CONTENT_TODO"
  // Detail sections (optional until written)
  overview?: string
  architecture?: ArchitectureNode[]
  implementation?: string
  challenges?: string[]
  decisions?: string[]
  results?: string[]
  nextSteps?: string[]
  screenshots?: Array<{ src: string; alt: string }>
}
```

**Rule:** If `contentStatus === "PROJECT_CONTENT_TODO"` or `status === "example"`, UI should clearly treat it as editable sample content—not claimed client work.

### Experience

```ts
ExperienceItem {
  id: string
  company: string                 // PROJECT_CONTENT_TODO if unknown
  role: string
  startDate: string               // ISO date or YYYY-MM
  endDate: string | "present"
  description: string
  technologies: string[]
  accomplishments: string[]       // only real, measurable when data exists
  contentStatus: "final" | "PROJECT_CONTENT_TODO"
}
```

### Service

```ts
Service {
  id: string
  title: string
  summary: string
  offerings: string[]
  icon?: string
}
```

### Open-source repo (manual or API-mapped)

```ts
OpenSourceRepo {
  name: string
  description: string
  url: string
  language?: string
  stars?: number
  topics?: string[]
}
```

### Resume

Aggregates site summary, skills (`skills.ts`), experience, projects, optional education/certifications—all from content modules. Print CSS targets `/resume`.

### Contact form (validation model)

```ts
ContactPayload {
  name: string
  email: string                   // valid email
  projectType: string
  budgetRange: string
  message: string                 // min length enforced
}
```

## Expertise areas (initial skill labels)

Python, FastAPI, Django, PostgreSQL, Redis, Celery, Docker, AWS, GCP, React, Next.js, Flutter, AI/LLM, RAG, Vector Search, Prompt Engineering, AI Agents, SaaS, REST APIs — edit groups in `src/content/skills.ts`.

## Sample content (Phase 25)

Illustrative entries demonstrate capability without inventing client work:

| Surface | Honesty markers | Owner action |
| --- | --- | --- |
| Projects | `status: "example"`, `contentStatus: "PROJECT_CONTENT_TODO"`, “Editable sample” badge | Replace slugs, narratives, links, and images with real projects |
| Experience | Template row with placeholder company/role/dates | Replace with factual timeline |
| Case studies | Summaries point to project detail pages | Extend with MDX or richer fields when ready |
| Results / metrics | Remain `PROJECT_CONTENT_TODO` until real measurements exist | Never invent numbers |

Expertise labels reflected across `skills.ts`, project tech stacks, services, and about focus areas:

Python, FastAPI, Django, PostgreSQL, Redis, Celery, Docker, AWS, GCP, React, Next.js, Flutter, AI/LLM, RAG, Vector Search, Prompt Engineering, AI Agents, SaaS, REST APIs.

## MDX usage

Use MDX for long case-study bodies when prose outweighs structured fields. Frontmatter must still map to `Project` metadata for listing/SEO.

## Update workflow for the owner

1. Edit `src/content/site.ts` for identity, socials, availability, SEO defaults.
2. Edit `src/content/skills.ts` for stack / resume skill groups.
3. Edit `src/content/sections.ts` for section and page headings.
4. Add/update projects in `src/content/projects/`.
5. Update experience, services, about, open source similarly.
6. Drop assets into `public/images/...` and `public/resume/` (see `docs/ASSETS.md`).
7. Set env: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SITE_NAME`, `NEXT_PUBLIC_AUTHOR_NAME`.
8. Rebuild / redeploy.
