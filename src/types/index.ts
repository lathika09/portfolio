export type ProjectCategory =
  "frontend" | "fullstack" | "mobile" | "backend" | "python" | "other";

export type ProjectStatus =
  "completed" | "in-progress" | "academic" | "internship" | "planned";

export type ProjectMockupType =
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
  tagline: string;
  summary: string;
  description: string;
  category: ProjectCategory;
  categoryLabel: string;
  platform: string;
  status: ProjectStatus;
  featured: boolean;
  role: string;
  timeline: string;
  accentHex: string;
  mockupType: ProjectMockupType;
  techStack: string[];
  problem: string;
  solution: string;
  contribution: string[];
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

export type SkillCategory = "frontend" | "backend" | "database" | "tools";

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

export interface Experience {
  id: string;
  role: string;
  company: string;
  projectLabel?: string;
  location: string;
  employmentType:
    "full-time" | "part-time" | "contract" | "internship" | "freelance";
  startDate: string;
  endDate: string | null;
  summary: string;
  responsibilities: string[];
  technologies: string[];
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
