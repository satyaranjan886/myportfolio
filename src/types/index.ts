/**
 * Shared content and domain types.
 * UI components should import these instead of inventing inline shapes.
 */

export type ContentStatus = "final" | "PROJECT_CONTENT_TODO";

export type ProjectCategory =
  | "AI"
  | "SaaS"
  | "Backend"
  | "Web"
  | "Mobile"
  | "Automation";

export type ProjectStatus =
  | "shipped"
  | "in-progress"
  | "archived"
  | "example";

export type BuildingStatus = "active" | "paused" | "planned";

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  email?: string;
}

export interface SiteAvailability {
  isAvailable: boolean;
  label: string;
}

export interface SiteSeo {
  titleTemplate: string;
  defaultDescription: string;
  ogImage?: string;
  /** Descriptive alt for the og:image / twitter:image card. */
  ogImageAlt?: string;
}

export interface CurrentlyBuildingItem {
  id: string;
  label: string;
  category: string;
  status: BuildingStatus;
}

export interface EducationItem {
  id: string;
  institution: string;
  credential: string;
  startDate?: string;
  endDate?: string;
  details?: string;
  contentStatus: ContentStatus;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year?: string;
  url?: string;
  contentStatus: ContentStatus;
}

export interface ResumeContent {
  education: EducationItem[];
  certifications: CertificationItem[];
  skillGroups?: Array<{ label: string; skills: string[] }>;
}

export interface SiteConfig {
  name: string;
  title: string;
  tagline: string;
  summary: string;
  /** Short hero supporting line (stack / focus). */
  highlight: string;
  email: string;
  /** Optional — shown on contact and resume pages only. */
  phone?: string;
  availability: SiteAvailability;
  social: SocialLinks;
  location?: string;
  resumePath?: string;
  /** Optional privacy policy route or absolute URL. Hidden when unset. */
  privacyHref?: string;
  seo: SiteSeo;
  currentlyBuilding: CurrentlyBuildingItem[];
  technologies: string[];
}

export interface AboutFocusArea {
  id: string;
  title: string;
  description: string;
  topics: string[];
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  approachTitle: string;
  approach: string;
  focusAreas: AboutFocusArea[];
  contentStatus: ContentStatus;
}

export interface MediaAsset {
  src: string;
  alt: string;
}

export interface ProjectLinks {
  github?: string;
  live?: string;
  caseStudy?: string;
}

export type ProjectAccessType = "public" | "private" | "nda";

export interface ProjectAccess {
  type: ProjectAccessType;
  githubUrl?: string;
  liveUrl?: string;
  contactEnabled?: boolean;
  accessMessage?: string;
}

/** Generalized or project-specific architecture node for diagrams. */
export interface ArchitectureNode {
  id: string;
  label: string;
  description: string;
  parentId?: string | null;
}

export interface Project {
  slug: string;
  name: string;
  shortDescription: string;
  role?: string;
  problem: string;
  solution?: string;
  features?: string[];
  contributions?: string[];
  category: ProjectCategory[];
  type: string;
  status: ProjectStatus;
  technologies: string[];
  access: ProjectAccess;
  links: ProjectLinks;
  image?: MediaAsset;
  featured: boolean;
  contentStatus: ContentStatus;
  overview?: string;
  architecture?: ArchitectureNode[];
  implementation?: string;
  challenges?: string[];
  decisions?: string[];
  results?: string[];
  nextSteps?: string[];
  screenshots?: MediaAsset[];
  /**
   * Structured engineering narrative (Step 4 proof layer). Rendered as
   * Context → Challenge → Approach → Outcome on the detail page.
   * Edit in src/content/projects/narratives.ts.
   */
  narrative?: ProjectNarrative;
  /** 2–3 sentence impact summary, outcome-first (case-studies index). */
  caseStudySummary?: string;
}

export interface ProjectNarrative {
  /** 2–3 sentences: what/why, role, team, duration. */
  context: string;
  /** The real technical constraint (no "Project scope:" boilerplate). */
  challenge: string;
  /** Architecture decisions, in the project's own tech vocabulary. */
  approach: string;
  /** Metric if supplied, else a concrete qualitative result. */
  outcome: string;
}

export interface CaseStudy {
  slug: string;
  projectSlug: string;
  title: string;
  summary: string;
  contentStatus: ContentStatus;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string | "present";
  location?: string;
  description: string;
  technologies: string[];
  accomplishments: string[];
  contentStatus: ContentStatus;
}

export interface Service {
  id: string;
  title: string;
  summary: string;
  offerings: string[];
  icon?: string;
}

/**
 * "Working with me" block on /services (Step 4d) — engagement process,
 * what a good brief includes, and the response-time commitment.
 * Edit in src/content/services/index.ts (workingWithMe).
 */
export interface WorkingWithMe {
  title: string;
  introduction: string;
  /** Discovery → scope → build → handoff, one line each. */
  process: Array<{ step: string; line: string }>;
  /** What a good brief includes. */
  brief: string[];
  /** Response-time commitment. */
  responseCommitment: string;
}

/**
 * Stable shape for open-source cards.
 * Manual content today; a GitHub API adapter can map into this later.
 */
export interface OpenSourceRepo {
  name: string;
  description: string;
  url: string;
  language?: string;
  stars?: number;
  topics?: string[];
}

/**
 * Contact form. Required: name, email, message ("What do you need?").
 * Optional: company/role and an estimated budget bucket.
 */
export type ContactBudgetRange =
  | "under-2k"
  | "2k-10k"
  | "10k-50k"
  | "50k-plus";

export interface ContactPayload {
  name: string;
  email: string;
  /** "What do you need?" — problem, constraints, and what done looks like. */
  message: string;
  /** Optional — company or role. */
  company?: string;
  /** Optional — estimated budget bucket (ContactBudgetRange). */
  budget?: ContactBudgetRange | string;
}

export type ContactFieldErrors = Partial<
  Record<keyof ContactPayload, string>
>;

export interface NavItem {
  href: string;
  label: string;
}

/* ------------------------- Home page (data-driven) ------------------------- */

export interface HomeMetric {
  value: string;
  label: string;
}

export interface CapabilityCluster {
  label: string;
  items: string[];
}

export interface HomeServiceTile {
  id: string;
  title: string;
  blurb: string;
  chips: string[];
  icon: string;
}

export interface Testimonial {
  quote: string;
  role: string;
}

export interface HomeStep {
  n: string;
  title: string;
  line: string;
}

export interface HomeContent {
  hero: {
    eyebrow: string;
    name: string;
    valueProp: string;
    metrics: HomeMetric[];
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  coreStack: {
    label: string;
    clusters: CapabilityCluster[];
  };
  featuredWork: {
    label: string;
    eyebrow: string;
    description: string;
    /** One-sentence outcome per featured project slug. */
    outcomes: Record<string, string>;
  };
  services: {
    label: string;
    description: string;
    linkLabel: string;
    linkHref: string;
    tiles: HomeServiceTile[];
  };
  proof: {
    label: string;
    description: string;
    metrics: HomeMetric[];
    testimonials: Testimonial[];
  };
  howIWork: {
    label: string;
    steps: HomeStep[];
  };
  contact: {
    title: string;
    line: string;
    primary: { label: string; href: string };
  };
}
