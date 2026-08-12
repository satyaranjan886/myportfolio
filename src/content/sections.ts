/**
 * Section and page headings — edit copy here, not in UI components.
 */
export type SectionHeading = {
  eyebrow: string;
  title: string;
  description: string;
};

export const sectionHeadings = {
  projects: {
    featured: {
      eyebrow: "Projects",
      title: "Featured work",
      description:
        "Highlighted projects from recent full-stack, AI, and platform work.",
    },
    page: {
      eyebrow: "Projects",
      title: "Work and case studies",
      description:
        "Selected projects from professional work. Filter by category or open a project for responsibilities and technologies.",
    },
  },
  experience: {
    home: {
      eyebrow: "Experience",
      title: "Professional timeline",
      description:
        "Roles and systems work. Dates, employers, and metrics stay editable — never invent numbers.",
    },
    page: {
      eyebrow: "Experience",
      title: "Professional timeline",
      description:
        "Timeline of roles and systems work. Replace PROJECT_CONTENT_TODO fields with real employers, dates, and accomplishments — never invent metrics.",
    },
  },
  services: {
    home: {
      eyebrow: "Services",
      title: "How I can help",
      description:
        "Freelance engagements focused on AI, backend, SaaS, and full-stack delivery — scoped to the problem, not overpromised outcomes.",
    },
    page: {
      eyebrow: "Services",
      title: "Services for AI and software products",
      description:
        "Capability-focused offerings for freelance and consulting work. Engagements start with the problem and architecture, not a fixed template.",
    },
  },
  openSource: {
    home: {
      eyebrow: "Open Source",
      title: "GitHub work",
      description:
        "Selected public repositories. Data is manual today; the UI is ready for a GitHub API adapter later.",
    },
  },
  currentlyBuilding: {
    home: {
      eyebrow: "Focus",
      title: "Currently building",
      description:
        "Current areas of work. Status values come from editable site content — not fabricated progress claims.",
    },
  },
  architecture: {
    home: {
      eyebrow: "Systems",
      title: "Technical architecture",
      description:
        "A generalized view of how I structure production AI and SaaS systems — clients, API boundaries, data stores, workers, and model workflows.",
    },
  },
  contact: {
    page: {
      eyebrow: "Contact",
      title: "Start a project",
      description:
        "Tell me about the problem, constraints, and what “done” looks like. I’ll reply with the best next step.",
    },
  },
  caseStudies: {
    page: {
      eyebrow: "Case Studies",
      title: "Engineering write-ups",
      description:
        "Deep dives live on project detail pages. This index links to engineering narratives without duplicating content.",
    },
  },
  resume: {
    page: {
      eyebrow: "Resume",
      title: "Resume",
      description:
        "Data-driven resume composed from site, skills, experience, and projects. Education and certifications appear only when provided.",
    },
  },
  technologyStrip: {
    label: "Core stack",
  },
} as const;

export function getProjectsFeaturedHeading(): SectionHeading {
  return sectionHeadings.projects.featured;
}

export function getProjectsPageHeading(): SectionHeading {
  return sectionHeadings.projects.page;
}

export function getExperienceHomeHeading(): SectionHeading {
  return sectionHeadings.experience.home;
}

export function getExperiencePageHeading(): SectionHeading {
  return sectionHeadings.experience.page;
}

export function getServicesHomeHeading(): SectionHeading {
  return sectionHeadings.services.home;
}

export function getServicesPageHeading(): SectionHeading {
  return sectionHeadings.services.page;
}

export function getOpenSourceHomeHeading(): SectionHeading {
  return sectionHeadings.openSource.home;
}

export function getCurrentlyBuildingHeading(): SectionHeading {
  return sectionHeadings.currentlyBuilding.home;
}

export function getArchitectureHomeHeading(): SectionHeading {
  return sectionHeadings.architecture.home;
}

export function getContactPageHeading(): SectionHeading {
  return sectionHeadings.contact.page;
}

export function getCaseStudiesPageHeading(): SectionHeading {
  return sectionHeadings.caseStudies.page;
}

export function getResumePageHeading(): SectionHeading {
  return sectionHeadings.resume.page;
}

export function getTechnologyStripLabel(): string {
  return sectionHeadings.technologyStrip.label;
}
