/**
 * Skills & technologies — sourced from resume.pdf via resume-profile.ts
 */
import {
  resumeSkillGroups,
  type ResumeSkillGroups,
} from "@/content/resume-profile";

export type SkillGroup = {
  label: string;
  skills: string[];
};

function toSkillGroups(groups: ResumeSkillGroups): SkillGroup[] {
  return [
    { label: "Programming languages", skills: groups.programmingLanguages },
    { label: "Web technologies", skills: groups.webTechnologies },
    { label: "Frameworks & libraries", skills: groups.frameworks },
    { label: "Databases", skills: groups.databases },
    { label: "ORM", skills: groups.orm },
    { label: "Cloud & platforms", skills: groups.toolsAndPlatforms },
    { label: "Testing", skills: groups.testing },
    { label: "Other", skills: groups.other },
  ];
}

export const skillGroups: SkillGroup[] = toSkillGroups(resumeSkillGroups);

/** Flat, de-duplicated list for the home technology strip. */
export const technologies: string[] = [
  ...new Set(skillGroups.flatMap((group) => group.skills)),
];

export function getSkillGroups(): SkillGroup[] {
  return skillGroups;
}

export function getTechnologies(): string[] {
  return technologies;
}
