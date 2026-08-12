# Resume content map

> `resume.pdf` (project root) is the source of truth for resume-derived factual information.  
> Normalized data lives in typed content files — the PDF is **not** parsed at runtime.

## Source → website mapping

| Resume section | Content file | Website surface |
| --- | --- | --- |
| Name, title, summary, contact | `src/content/resume-profile.ts` → `site.ts` | Hero, header, footer, metadata, JSON-LD |
| Professional summary | `resume-profile.ts` → `about.ts` | About section, resume page summary |
| Technical skills | `resume-profile.ts` → `skills.ts` | Technology strip, resume skills, about focus cards |
| Professional experience | `resume-profile.ts` → `experience/index.ts` | Experience page, home experience section, resume page |
| Projects | `resume-projects.ts` → `projects/index.ts` | Featured projects, `/projects`, project detail, resume projects list |
| Featured projects | `projects` (`featured: true`) | Home `#projects`, case studies index |
| Education | `resume-profile.ts` → `resume.ts` | Resume page |
| Certifications / awards | Not in resume | Hidden (empty arrays) |
| Email, phone, LinkedIn, location | `site.ts` | Contact page, resume header, footer (email/LinkedIn) |
| PDF download | `public/resume/resume.pdf` | Hero, resume page, `site.resumePath` |

## Experience (August 2026 resume)

| Company | Role | Dates |
| --- | --- | --- |
| Exaqode Infotech Private Limited | Team Lead \| Python / Full Stack Developer | Dec 2025 – Present |
| Amoghnya Tech Solutions Pvt. Ltd | Senior Python Developer \| Team Lead | Feb 2023 – Dec 2025 |
| Itaims | Senior Python Developer | Jun 2022 – Feb 2023 |
| Aim2door Technology | Junior Python Developer | Dec 2021 – Jun 2022 |
| Vrinsoft Technology | Junior Python Developer | Jan 2020 – Dec 2021 |
| Peanut Square LLP | Junior Python Developer | Jan 2019 – Jan 2020 |

## Featured projects (from resume)

1. Real-Time Video Streaming with Wowza and Python  
2. Text-to-Image Generator Using Generative AI  
3. Machine Vault Security Management System  
4. Web Application Development for Wind Turbine Performance Prediction  
5. AI Bill System  

## Update workflow

When you replace `resume.pdf`:

1. Replace `resume.pdf` at the project root (and copy to `public/resume/resume.pdf` if needed).
2. Re-extract text (e.g. `pdftotext resume.pdf -`).
3. Update `src/content/resume-profile.ts` and `src/content/projects/resume-projects.ts`.
4. Verify mapped files: `site.ts`, `about.ts`, `skills.ts`, `experience/index.ts`, `projects/index.ts`, `resume.ts`, `case-studies/index.ts`.
5. Run `npm run test:all`.
6. Review `docs/RESUME_CONTENT_MAP.md` and deploy.

See also: `docs/CONTENT_MODEL.md`, root `README.md`.

## Normalization notes (PDF artifacts)

| Resume text | Normalized in content |
| --- | --- |
| Jupiter Notebook | Jupyter Notebook |
| Teblue | Tableau |
| fluter / fluter | Flutter |

GitHub URL was **not** present in the resume — no GitHub link is shown.

## Manual verification recommended

- Employment dates and company names  
- Itaims efficiency metric (14%)  
- Project durations and technology lists  
- Phone number visibility (contact + resume only)
