import type { ExperienceItem } from "@/types";
import { resumeExperience } from "@/content/resume-profile";

/**
 * Work experience — sourced from resume.pdf via resume-profile.ts
 */
export const experience: ExperienceItem[] = resumeExperience.map((entry) => ({
  id: entry.id,
  company: entry.company,
  role: entry.role,
  startDate: entry.startDate,
  endDate: entry.endDate,
  location: entry.location,
  description: entry.description,
  technologies: entry.technologies,
  accomplishments: [...entry.achievements, ...entry.responsibilities.slice(0, 5)],
  contentStatus: "final" as const,
}));

export function getAllExperience(): ExperienceItem[] {
  return experience;
}
