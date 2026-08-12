import type { NavItem, ProjectCategory } from "@/types";

export const SITE_NAME_FALLBACK = "Portfolio";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "AI",
  "SaaS",
  "Backend",
  "Web",
  "Mobile",
  "Automation",
];

export const PRIMARY_NAV: NavItem[] = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
];

export const SECONDARY_NAV: NavItem[] = [
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export const FOOTER_NAV: NavItem[] = [
  ...PRIMARY_NAV,
  ...SECONDARY_NAV,
];

export const FOOTER_CONNECT_NAV: NavItem[] = [
  { href: "/contact", label: "Start a project" },
  { href: "/resume", label: "Resume" },
  { href: "/services", label: "Services" },
];

export const CONTACT_PROJECT_TYPES = [
  { value: "ai-llm", label: "AI / LLM" },
  { value: "backend", label: "Backend" },
  { value: "saas", label: "SaaS" },
  { value: "full-stack", label: "Full-Stack" },
  { value: "mobile", label: "Mobile" },
  { value: "other", label: "Other" },
] as const;

export const CONTACT_BUDGET_RANGES = [
  { value: "undecided", label: "Not sure yet" },
  { value: "under-2k", label: "Under $2k" },
  { value: "2k-5k", label: "$2k – $5k" },
  { value: "5k-10k", label: "$5k – $10k" },
  { value: "10k-plus", label: "$10k+" },
] as const;

export const CONTACT_MESSAGE_MIN_LENGTH = 20;
export const CONTACT_NAME_MAX_LENGTH = 120;
export const CONTACT_EMAIL_MAX_LENGTH = 254;
export const CONTACT_MESSAGE_MAX_LENGTH = 5000;
export const CONTACT_BODY_MAX_BYTES = 16_384;
export const CONTACT_RATE_LIMIT = 5;
export const CONTACT_RATE_WINDOW_MS = 60_000;
