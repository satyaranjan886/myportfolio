import type { SiteConfig } from "@/types";
import { getTechnologies } from "@/content/skills";
import { resumePersonal } from "@/content/resume-profile";

/**
 * Site-wide identity — personal fields sourced from resume.pdf (resume-profile.ts).
 */
export const site: SiteConfig = {
  name: resumePersonal.name,
  title: resumePersonal.title,
  tagline:
    "Fullstack engineer building production web applications with Python, React, and cloud-native backends.",
  summary: resumePersonal.summary,
  highlight:
    "Python, Django, Flask, FastAPI, React, PostgreSQL, Docker, AWS, Azure, GCP, and generative AI integrations.",
  email: resumePersonal.email,
  phone: resumePersonal.phone,
  availability: {
    isAvailable: true,
    label: "Open to discussing selected freelance and full-time opportunities",
  },
  social: {
    github: "https://github.com/satyaranjan886",
    linkedin: resumePersonal.linkedin,
    email: resumePersonal.email,
  },
  location: resumePersonal.location,
  resumePath: "/resume/resume.pdf",
  seo: {
    titleTemplate: "%s · Satyaranjan Swain",
    defaultDescription:
      "Portfolio of Satyaranjan Swain — Fullstack Engineer with 6 years of experience in Python, React, REST APIs, cloud infrastructure, and AI-powered applications.",
    // 1200×630 PNG — LinkedIn/X/crawlers do not render the old SVG.
    // Regenerate with: npm run generate:og (deterministic, committed fonts).
    ogImage: "/og/og.png",
    ogImageAlt:
      "Satyaranjan Swain — Fullstack Engineer. Python, AI, and SaaS in production; Django, FastAPI, React, AWS.",
  },
  currentlyBuilding: [
    {
      id: "generative-ai",
      label: "Generative AI applications",
      category: "AI",
      status: "active",
    },
    {
      id: "fullstack-python",
      label: "Full-stack Python products",
      category: "Web",
      status: "active",
    },
    {
      id: "cloud-data",
      label: "Cloud and data platform work",
      category: "Backend",
      status: "active",
    },
  ],
  technologies: getTechnologies(),
};
