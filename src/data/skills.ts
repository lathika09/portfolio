import type { Skill, SkillCategory } from "@/types";

export const skillCategoryMeta: Record<
  SkillCategory,
  { label: string; shortLabel: string; accent: string; summary: string }
> = {
  frontend: {
    label: "Frontend Engineering",
    shortLabel: "Frontend",
    accent: "#3B82F6",
    summary: "Crafting responsive, accessible, interactive user interfaces.",
  },
  backend: {
    label: "Backend & Programming",
    shortLabel: "Backend",
    accent: "#7C3AED",
    summary: "Application logic, API integration, and server-side thinking.",
  },
  database: {
    label: "Databases",
    shortLabel: "Database",
    accent: "#3FFFA3",
    summary: "Structured relational schemas and flexible document storage.",
  },
  tools: {
    label: "Developer Tooling",
    shortLabel: "Tools",
    accent: "#94A3B8",
    summary: "Version control, debugging, API testing, and containerization.",
  },
};

export const skills: Skill[] = [
  // Frontend
  {
    id: "html",
    name: "HTML",
    category: "frontend",
    role: "Semantic Structure",
    description:
      "Accessible, semantic markup forming the foundation of SEO-friendly and screen-reader-ready web interfaces.",
    relatedProjects: ["IndiaCorporates", "LatZio"],
    connections: ["css", "javascript", "react"],
  },
  {
    id: "css",
    name: "CSS",
    category: "frontend",
    role: "Layout & Visual Systems",
    description:
      "Responsive Flexbox/Grid layouts, custom properties, fluid typography, and motion-aware styling.",
    relatedProjects: ["IndiaCorporates", "VolunteerConnect"],
    connections: ["html", "tailwind", "javascript"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "frontend",
    role: "Client & Full-Stack Logic",
    description:
      "Core ES6+ programming powering interactive interfaces, asynchronous API calls, and dynamic web apps.",
    relatedProjects: ["VolunteerConnect", "LatZio", "IndiaCorporates"],
    connections: ["html", "react", "nextjs", "apis"],
  },
  {
    id: "react",
    name: "React",
    category: "frontend",
    role: "Component UI Architecture",
    description:
      "Modular component design, state management, role-based UI flows, and reusable design systems.",
    relatedProjects: ["VolunteerConnect"],
    connections: ["javascript", "nextjs", "tailwind", "apis"],
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    role: "App Router Framework",
    description:
      "Server/client rendering architecture, dynamic routes, SEO metadata, and optimized web delivery.",
    relatedProjects: ["Portfolio"],
    connections: ["react", "tailwind", "apis", "postgresql"],
  },
  {
    id: "angular",
    name: "Angular",
    category: "frontend",
    role: "SPA Fundamentals",
    note: "Basic",
    description:
      "Foundational familiarity with Angular's component-based architecture, routing, and TypeScript templates.",
    relatedProjects: [],
    connections: ["javascript", "html", "css"],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "frontend",
    role: "Utility-First Styling",
    description:
      "Rapid, consistent UI engineering with design tokens, responsive breakpoints, and clean dark-mode themes.",
    relatedProjects: ["VolunteerConnect", "Portfolio"],
    connections: ["css", "react", "nextjs"],
  },

  // Backend & Programming
  {
    id: "python",
    name: "Python",
    category: "backend",
    role: "Application & Script Engineering",
    description:
      "Structured backend logic, record management applications, and internship problem-solving projects.",
    relatedProjects: ["Library Management System", "CodeClause"],
    connections: ["apis", "mysql", "postgresql"],
  },
  {
    id: "java",
    name: "Java",
    category: "backend",
    role: "Object-Oriented Programming",
    description:
      "Strong OOP fundamentals, structured programming patterns, and Android/application-layer comprehension.",
    relatedProjects: ["MediWise"],
    connections: ["apis", "mysql"],
  },
  {
    id: "apis",
    name: "Backend & APIs",
    category: "backend",
    role: "Full-Stack Integration",
    description:
      "Connecting frontend interfaces with REST APIs, structured JSON payloads, validation, and authentication flows.",
    relatedProjects: ["VolunteerConnect", "RestEZ", "MediWise"],
    connections: [
      "javascript",
      "react",
      "python",
      "postgresql",
      "mongodb",
      "postman",
    ],
  },

  // Database
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "database",
    role: "Relational Data Modeling",
    description:
      "Normalized relational tables, foreign-key relationships, and role/activity tracking queries.",
    relatedProjects: ["VolunteerConnect"],
    connections: ["apis", "python", "nextjs"],
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "database",
    role: "Structured SQL Systems",
    description:
      "Core SQL querying, CRUD schema design, indexing fundamentals, and academic record management.",
    relatedProjects: ["Library Management System"],
    connections: ["python", "java", "apis"],
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "database",
    role: "Document Data Storage",
    description:
      "Flexible schema modeling for modern web applications and JSON-like document workflows.",
    relatedProjects: ["LatZio"],
    connections: ["apis", "javascript"],
  },

  // Tools
  {
    id: "git",
    name: "Git",
    category: "tools",
    role: "Version Control",
    description:
      "Clean branching workflows, commit hygiene, pull-request collaboration, and repository management.",
    relatedProjects: ["All Projects"],
    connections: ["vscode", "docker"],
  },
  {
    id: "vscode",
    name: "VS Code",
    category: "tools",
    role: "Development Environment",
    description:
      "Primary editor configured with TypeScript diagnostics, linting, formatting, and debugging tools.",
    relatedProjects: ["All Projects"],
    connections: ["git", "postman"],
  },
  {
    id: "postman",
    name: "Postman",
    category: "tools",
    role: "API Testing & Debugging",
    description:
      "Inspecting HTTP requests, validating response schemas, and debugging backend endpoints.",
    relatedProjects: ["VolunteerConnect", "RestEZ"],
    connections: ["apis", "vscode"],
  },
  {
    id: "docker",
    name: "Docker",
    category: "tools",
    role: "Containerization",
    description:
      "Reproducible development environments and foundational container workflows for full-stack apps.",
    relatedProjects: [],
    connections: ["git", "postgresql", "mongodb"],
  },
];

export const skillCategories: SkillCategory[] = [
  "frontend",
  "backend",
  "database",
  "tools",
];
