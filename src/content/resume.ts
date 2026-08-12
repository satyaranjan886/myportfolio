import type { ResumeContent } from "@/types";
import { resumeEducation } from "@/content/resume-profile";
import { skillGroups } from "@/content/skills";

/**
 * Resume page extras — education from resume.pdf; skills/experience/projects composed elsewhere.
 */
export const resumeContent: ResumeContent = {
  education: resumeEducation.map((entry) => ({
    id: entry.id,
    institution: entry.institution,
    credential: `${entry.credential} in ${entry.field}`,
    startDate: entry.startDate,
    endDate: entry.endDate,
    details: entry.location ? `${entry.location}` : undefined,
    contentStatus: "final" as const,
  })),
  certifications: [],
  skillGroups,
};

export function getResumeContent(): ResumeContent {
  return resumeContent;
}
