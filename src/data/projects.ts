import { personalProjects } from "@/data/personal-projects";
import { professionalProjects } from "@/data/professional-projects";
import type { Project } from "@/types";

export {
  professionalProjects,
  getProfessionalProjects,
  getProfessionalProjectBySlug,
} from "@/data/professional-projects";
export {
  personalProjects,
  getPersonalProjects,
} from "@/data/personal-projects";

export const projects: Project[] = [
  ...professionalProjects,
  ...personalProjects,
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}

export function getAdjacentProjects(slug: string): {
  previous: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { previous: null, next: null };

  const previous =
    index > 0
      ? (projects[index - 1] ?? null)
      : (projects[projects.length - 1] ?? null);
  const next =
    index < projects.length - 1
      ? (projects[index + 1] ?? null)
      : (projects[0] ?? null);

  return { previous, next };
}
