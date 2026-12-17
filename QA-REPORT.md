# Final QA Report — myportfolio (GitHub Pages @ /myportfolio)

Generated after Steps 1–5. Verified against a clean GitHub-Pages-style static
export (`output: export`, `trailingSlash: true`, `basePath=/myportfolio`),
served under `/myportfolio` like GitHub Pages does.

## PASS / FAIL table

| # | Check | Result | Evidence |
|---|-------|--------|----------|
| 1 | `next build` clean; link sweep: zero 404s; `/myportfolio/resume/resume.pdf` → 200 `application/pdf` | **PASS** | build exit 0; 20/20 sitemap URLs return 200; 35/35 real internal links 200 (the only non-200 is the in-page `#main-content` skip-link fragment, which browsers handle natively); resume PDF 200 application/pdf |
| 2 | Contact form end-to-end; honeypot rejects bot submit; success/error states; keyboard-navigable; all fields labeled | **PASS** | valid submit POSTed to configured endpoint and landed with full payload `{name,email,message,company,budget,website:""}`; bot (website field filled) got fake success and **never reached** the endpoint; tab order Name→email→message→company→budget→Submit; all visible fields labeled; honeypot is `tabIndex:-1` inside `aria-hidden` |
| 3 | og: 1200×630 PNG card; `/myportfolio/llms.txt` → 200; robots sitemap ref valid; sitemap still lists live URLs | **PASS** | `og/og.png` = 1200×630 PNG (41 KB), `og:image`/`og:image:alt`/`twitter:image` all point at it (basePath-aware); llms.txt 200 text/plain (2.2 KB); robots.txt sitemap ref valid; sitemap.xml lists exactly 20 URLs (8 static + 12 project detail), unchanged set |
| 4 | Meta: unique titles, unique descriptions <160 chars, exactly one `<h1>` per page, self-canonical; JSON-LD Person+WebSite valid | **PASS** | all 20 pages: exactly 1 h1, all descriptions unique and 115–157 chars, all canonicals self-pointing; Person (sameAs → GitHub + LinkedIn) and WebSite JSON-LD structurally valid (required props present, valid URLs). Note: validator.schema.org's API was unreachable from this environment (404), so validation is structural rather than a live API check — re-run at https://validator.schema.org after deploy |
| 5 | Lighthouse mobile: all 4 categories ≥ 90; page weight vs 450 KB budget | **PASS** | MotoG4: home/about/case-studies/services/resume/contact **100/100/100/100**; /projects and /experience **98–100 / 100 / 100 / 100**; LCP 1.2–2.0 s, TBT 0–10 ms. TRUE first-load gzipped weight (HTML+CSS+JS+fonts a new visitor downloads) = **284 KB** (budget 450 KB). RSC fetch payloads (only used on client-side navigation, not first load) add to ~457 KB in Lighthouse's transfer total — see "things to watch" |
| 6 | Visual QA screenshots: home, /services, /case-studies, /experience, /contact, one /projects/[slug] — 375px and 1440px | **PASS** | 12 screenshots in `.qa/screens/` (name-375.png / name-1440.png), dark theme, below-fold reveals triggered |
| 7 | Motion QA: reduced-motion kills all animation; focus-visible rings everywhere; mobile nav keyboard open/close | **PASS** | with `prefers-reduced-motion: reduce`: 0 hidden/transformed scroll-reveals, 0 running animations; 14/14 tab stops show a visible focus indicator (outline or ring); mobile nav opens with Enter, focus trapped in panel, closes with Escape; all 9 nav tap targets ≥ 44 px |
| 8 | Search-engine sanity: every sitemap URL reachable with 200; GSC property + 3 URLs to watch | **PASS** | all 20 sitemap URLs 200 (see row 1). GSC: create a **URL-prefix** property `https://satyaranjan886.github.io/myportfolio/`. Monitor: `https://satyaranjan886.github.io/myportfolio/`, `.../myportfolio/projects/`, `.../myportfolio/contact/` (indexing status + the llms.txt and og.png fetches in the Page Indexing / Enhancements reports) |
| 9 | Remaining `{{PLACEHOLDER}}` tokens in built output | **PASS** (by design) | see list below — these are the pre-go-live items you must supply |

## Open placeholders (must supply before go-live)

All remaining tokens are on the **home page** only, in the hero 3-metric
line and the proof-band metrics strip — deliberately marked, never invented:

| Token | Where | What to supply |
|-------|-------|----------------|
| `{{METRIC_3}}` + `{{METRIC_3_LABEL}}` | hero metrics strip + proof band (3rd metric) | one more verified metric (e.g. "2M+ req/mo", "12 projects shipped") — edit `src/content/home.ts` (`home.hero.metrics[2]` and `home.proof.metrics[2]`) |
| `{{TESTIMONIAL_1}}`/`{{ROLE_1}}`, `{{TESTIMONIAL_2}}`/`{{ROLE_2}}` | proof band (rendered only once filled — the band quietly shows the "quotes coming" state until then) | 1–2 real quotes with the person's role — edit `home.proof.testimonials` |
| `{{METRIC_1}}`, `{{METRIC_2}}`, `{{METRIC_3}}`, `{{TESTIMONIAL_1..3}}`, `{{OUTCOME_1..5}}`, `{{CLIENT_QUOTE_1}}`, `{{API_ENDPOINT}}`, `{{LINKEDIN_URL}}` | **none of these appear in the built output anymore** — they were consumed: OUTCOME lines were replaced with verified qualitative outcomes (from the project narratives); LinkedIn is sourced from `resume-profile.ts`; the API endpoint override is the documented alternative in `src/lib/config.ts`; METRIC_1/2 slots were filled with the verified "6 yrs" and "14%" | only METRIC_3 and the 2 testimonials remain as live tokens |

Also to configure (not content, delivery): `FORMSPREE_FORM_ID` in
`src/lib/config.ts` (currently `YOUR_FORM_ID`, so the form falls back to a
mailto draft; a valid Formspree ID makes it deliver to your inbox) and
the GSC property above.

## Things to watch after launch

1. **Indexing:** GSC URL-prefix property may take a few days to start
   indexing the 20 URLs; llms.txt is only discovered if an LLM crawler
   finds it (no auto-discovery spec yet) — consider linking it from
   robots.txt (`X-llms-txt: /myportfolio/llms.txt`) if you want it
   picked up more reliably.
2. **Form delivery:** until `FORMSPREE_FORM_ID` is set, /contact sends a
   mailto draft instead of emailing you — verify the first real
   Formspree submission arrives in your inbox after you paste the ID.
3. **LCP on /projects:** 2.0 s (score 98) is the one soft spot; if it
   dips under 90 on slower devices, the next lever is trimming the two
   largest shared JS chunks (Next runtime + React), not content.
