# Project Requirements

> Phase 0 discovery document. Content marked `PROJECT_CONTENT_TODO` must be replaced with factual owner-supplied data before presenting the site as a finished personal brand.

## Purpose

Build a production-grade personal developer portfolio for a **Python Developer, AI/LLM Engineer, Full-Stack Developer, SaaS Developer, and Freelancer**.

### Primary goals

1. Present technical expertise professionally.
2. Showcase real projects and case studies.
3. Generate freelance leads.
4. Help recruiters and companies understand experience quickly.
5. Be memorable through excellent UX and subtle interactions.
6. Be extremely fast and responsive.
7. Be SEO-friendly.
8. Be accessible (WCAG 2.2 AA practices where practical).
9. Be easy to update via content configuration.
10. Deploy for free via GitHub + Vercel.

## Audience

| Audience | Needs |
| --- | --- |
| Recruiters | Clear role summary, experience timeline, resume download, skills |
| Freelance clients | Services, proof of delivery, contact/hire CTA, availability |
| CTOs / hiring managers | Architecture thinking, project depth, tech credibility |
| Technical interviewers | Case studies, engineering decisions, stack fluency |
| Mobile visitors | Fast load, readable layout, easy contact |

## Non-goals

- Generic resume template aesthetics
- Invented work history, clients, metrics, or education
- Heavy animation or decorative noise
- Unnecessary dependencies
- Client-exposed secrets or tokens

## Functional requirements (by area)

### Site shell

- Sticky header with desktop nav + mobile hamburger
- Theme toggle (system → light/dark, persisted)
- Footer with nav, socials, copyright
- Global layout, error, not-found, and loading states

### Content surfaces

- Home (hero, tech strip, about, featured projects, services teaser, CTAs)
- About
- Projects list + filters + project detail (`/projects/[slug]`)
- Case studies (via project detail and/or dedicated routes)
- Experience timeline
- Services + freelance CTA
- Technical architecture showcase (generalized diagram)
- GitHub / open-source section (manual content first; API-ready later)
- Currently building
- Resume page + PDF download
- Contact form with validation

### Cross-cutting

- Content separated from UI (`src/content/*`)
- Typed content models
- SEO metadata, sitemap, robots, JSON-LD
- Accessibility and reduced-motion support
- Tests for critical user-facing behavior
- `.env.example` and secure public-env practices

## Content integrity rules

- Do **not** invent companies, clients, achievements, metrics, education, or certifications.
- Until factual content is supplied, use clearly marked editable samples (`PROJECT_CONTENT_TODO`).
- Availability status must reflect content config (never hardcode “available” if config says otherwise).
- Hide or disable links that do not exist (no fake GitHub/demo URLs).

## Success criteria

- Deployable on Vercel without code changes beyond env vars
- `npm run lint` and `npm run build` succeed
- Keyboard-navigable, responsive from 320px–1920px
- Content updates possible without rewriting components
- Communicates: *this person can design, build, deploy, and maintain production AI/software systems*

## Delivery process

Work **phase by phase** (Phases 0–35). After each phase: run, test, fix, document, then proceed. Do not skip unfinished functionality or replace real behavior with fake buttons.

## Owner-supplied data (pending)

| Field | Status |
| --- | --- |
| Legal / display name | `PROJECT_CONTENT_TODO` |
| Email | `PROJECT_CONTENT_TODO` |
| Location / timezone | `PROJECT_CONTENT_TODO` |
| GitHub / LinkedIn URLs | `PROJECT_CONTENT_TODO` |
| Exact projects & case studies | `PROJECT_CONTENT_TODO` |
| Work experience | `PROJECT_CONTENT_TODO` |
| Education / certifications | `PROJECT_CONTENT_TODO` |
| Resume PDF | `PROJECT_CONTENT_TODO` |
| Availability for freelance | Configurable; default TBD |
| Site URL | Via `NEXT_PUBLIC_SITE_URL` |
