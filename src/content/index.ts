/**
 * Portfolio content — single source of truth.
 *
 * Edit these modules to update site copy without changing UI components:
 * - Identity & SEO: site.ts (+ env vars for name/URL)
 * - Skills: skills.ts
 * - Section headings: sections.ts
 * - About, projects, experience, services, resume, open source: respective files
 */
export { about, getAboutContent } from "./about";
export { architectureLanes, getGeneralizedArchitecture } from "./architecture";
export { getServicesCta, ctaCopy } from "./cta";
export { getAllCaseStudies, getCaseStudyBySlug, getCaseStudyProject } from "./case-studies";
export { getAllExperience } from "./experience";
export {
  getResumePersonal,
  resumePersonal,
  resumeExperience,
  resumeEducation,
  resumeSkillGroups,
} from "./resume-profile";
export {
  getOpenSourceRepos,
  openSourceConfig,
  openSourceRepos,
} from "./open-source";
export {
  getAllProjects,
  getFeaturedProjects,
  getProjectBySlug,
  getProjectSlugs,
  projects,
} from "./projects";
export { getResumeContent, resumeContent } from "./resume";
export {
  getCaseStudiesPageHeading,
  getArchitectureHomeHeading,
  getContactPageHeading,
  getCurrentlyBuildingHeading,
  getExperienceHomeHeading,
  getExperiencePageHeading,
  getOpenSourceHomeHeading,
  getProjectsFeaturedHeading,
  getProjectsPageHeading,
  getResumePageHeading,
  getServicesHomeHeading,
  getServicesPageHeading,
  getTechnologyStripLabel,
  sectionHeadings,
} from "./sections";
export type { SectionHeading } from "./sections";
export { getAllServices, services } from "./services";
export {
  getSkillGroups,
  getTechnologies,
  skillGroups,
  technologies,
} from "./skills";
export { site } from "./site";
