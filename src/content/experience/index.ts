import type { ExperienceItem } from "@/types";
import { resumeExperience } from "@/content/resume-profile";

/**
 * Work experience — sourced from resume.pdf via resume-profile.ts
 *
 * Step 4: each role shows outcome-first highlights (max 3), edited in
 * HIGHLIGHTS below. Facts only — no invented team sizes or client names;
 * the 14% efficiency figure (Itaims) is the only verified metric on the
 * site, so it is the only number used. Roles without highlights fall
 * back to a trimmed (2-bullet) generic list instead of 5 generic ones.
 */
const HIGHLIGHTS: Record<string, string[]> = {
  "exaqode-2025": [
    "Lead end-to-end delivery of scalable Python and full-stack web applications for clients — from architecture and backend services to deployment.",
    "Ship backend services and REST APIs on PostgreSQL, Docker, and AWS with CI/CD; keep quality through code review and security-focused standards.",
    "Mentor developers and manage the delivery plan so project milestones land on time.",
  ],
  "amoghnya-2023": [
    "Delivered multiple full-stack Python projects (Django/Flask) on time, leading the development team and managing timelines, budgets, and resources.",
    "Primary client contact — scoping, regular updates, and post-project reviews that kept expectations aligned.",
    "Set engineering standards: code reviews, testing and CI practices, and performance optimization across the team's work.",
  ],
  "itaims-2022": [
    "Achieved a 14% increase in efficiency through database and backend application design and configuration.",
    "Designed and configured databases and backend applications with focus on quality, performance, and security.",
    "Integrated third-party services and APIs; mentored junior developers and handled production troubleshooting.",
  ],
  "aim2door-2021": [
    "Built Django web applications with MVC architecture and remote RESTful integrations with third-party platforms.",
    "Kept application reliability high through unit and integration testing, with documentation for knowledge sharing.",
  ],
  "vrinsoft-2020": [
    "Implemented MVC-based Django applications and remote REST integrations with third-party platforms.",
    "Managed MySQL databases — queries and stored procedures for data normalization.",
  ],
  "peanut-square-2019": [
    "Contributed to Python-based software delivery in a team setting — code review, enhancements, and bug fixes on existing code.",
  ],
};

function fallbackHighlights(entry: (typeof resumeExperience)[number]): string[] {
  // Trimmed, qualitative only — never more than 3.
  return [...entry.achievements, ...entry.responsibilities].slice(0, 2);
}

export const experience: ExperienceItem[] = resumeExperience.map((entry) => ({
  id: entry.id,
  company: entry.company,
  role: entry.role,
  startDate: entry.startDate,
  endDate: entry.endDate,
  location: entry.location,
  description: entry.description,
  technologies: entry.technologies,
  accomplishments: HIGHLIGHTS[entry.id] ?? fallbackHighlights(entry),
  contentStatus: "final" as const,
}));

export function getAllExperience(): ExperienceItem[] {
  return experience;
}
