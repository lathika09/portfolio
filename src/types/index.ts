export type ProjectClassification = "professional" | "personal";

export type ProjectCategory =
  "frontend" | "fullstack" | "mobile" | "backend" | "python" | "other";

export type ProjectStatus =
  "current" | "previous" | "completed" | "academic" | "planned";

export type ProjectMockupType =
  | "invocreto"
  | "volunteerconnect"
  | "latzio"
  | "restez"
  | "mediwise"
  | "library"
  | "indiacorporates";

export interface ProjectImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface ProjectArchitectureLayer {
  label: string;
  detail: string;
  accent?: "primary" | "secondary" | "highlight";
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  classification: ProjectClassification;
  classificationLabel: string;
  organization?: string;
  domain?: string;
  tagline: string;
  summary: string;
  description: string;
  category: ProjectCategory;
  categoryLabel: string;
  platform: string;
  status: ProjectStatus;
  statusLabel: string;
  featured: boolean;
  role: string;
  timeline: string;
  accentHex: string;
  mockupType: ProjectMockupType;
  /** Technologies confirmed as used by the project overall */
  techStack: string[];
  /** Label clarifying whether techStack reflects project stack or personal build stack */
  techStackHeading?: string;
  problem: string;
  solution: string;
  /** Confirmed individual contributions */
  contribution: string[];
  /** Optional heading override e.g. "Technical Exposure" for Invocreto */
  contributionHeading?: string;
  features: string[];
  challenges: string[];
  architecture: ProjectArchitectureLayer[];
  highlights: string[];
  liveUrl?: string | null;
  repositoryUrl?: string | null;
  coverImage?: ProjectImage | null;
  gallery?: ProjectImage[];
  note?: string;
}

export type SkillCategory =
  | "languages"
  | "frontend"
  | "backend"
  | "apis"
  | "database"
  | "baas"
  | "orm"
  | "architecture"
  | "templating"
  | "tools"
  | "other";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  description: string;
  role: string;
  relatedProjects: string[];
  connections: string[];
  note?: string;
}

export interface CompanyRole {
  id: string;
  designation: string;
  statusLabel: string;
  isCurrent: boolean;
  employmentType: string;
  duration?: string;
  /** Single-source-of-truth reference into src/data/professional-projects.ts */
  projectSlug: string;
  summary: string;
}

export interface Experience {
  id: string;
  company: string;
  location: string;
  progressionLabel: string;
  summary: string;
  /** Chronological roles under the same employer (newest first) */
  roles: CompanyRole[];
  companyUrl?: string | null;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate: string | null;
  highlights: string[];
  institutionUrl?: string | null;
}

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: "award" | "research" | "hackathon" | "recognition";
  description: string;
}

export interface JourneyMilestone {
  id: string;
  kind: "education" | "experience" | "achievement";
  dateLabel: string;
  title: string;
  organization: string;
  description: string;
}

export type SocialPlatform =
  "github" | "linkedin" | "x" | "email" | "portfolio" | "other";

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  platform: SocialPlatform;
  href: string | null;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  profession: string;
  title: string;
  description: string;
  targetRoles: string[];
  resumePath: string | null;
  availabilityConfirmed: boolean;
  availabilityLabel: string | null;
  socialLinks: SocialLink[];
}
