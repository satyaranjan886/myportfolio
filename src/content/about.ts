import type { AboutContent } from "@/types";
import { resumePersonal, resumeSkillGroups } from "@/content/resume-profile";

/**
 * About section — derived from resume professional summary and skills.
 */
export const about: AboutContent = {
  eyebrow: "About",
  title: "Fullstack engineering with Python, React, and scalable backends",
  paragraphs: [
    resumePersonal.summary,
    "I work across backend APIs, database design, front-end interfaces, and cloud deployments — from Django and Flask services to React product surfaces and AI integrations such as generative models and computer vision.",
    "Recent work includes team leadership, client-facing delivery, code reviews, and mentoring developers while shipping applications on AWS and related cloud platforms.",
  ],
  approachTitle: "How I work",
  approach:
    "Understand the product constraint first, design clear API and data boundaries, automate where it reduces risk, and keep implementations maintainable for the team that operates them after delivery.",
  focusAreas: [
    {
      id: "fullstack",
      title: "Full-stack development",
      description:
        "End-to-end web applications with Python backends and React or Flutter front ends.",
      topics: resumeSkillGroups.webTechnologies.concat([
        "Django",
        "Flask",
        "FastAPI",
      ]),
    },
    {
      id: "backend",
      title: "Backend & data",
      description:
        "RESTful APIs, relational databases, background jobs, and performance-focused backend design.",
      topics: resumeSkillGroups.databases.concat([
        "SQLAlchemy",
        "Django ORM",
        "Celery",
      ]),
    },
    {
      id: "ai-cloud",
      title: "AI & cloud",
      description:
        "Generative AI integrations, data platforms, and deployments on AWS, Azure, and GCP.",
      topics: [
        "Generative AI",
        "Stable Diffusion",
        "TensorFlow",
        "OpenCV",
        "AWS",
        "Docker",
        "Kubernetes",
      ],
    },
  ],
  contentStatus: "final",
};

export function getAboutContent(): AboutContent {
  return about;
}
