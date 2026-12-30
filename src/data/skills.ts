import type { Skill, SkillCategory } from "@/types";

export const skillCategoryMeta: Record<
  SkillCategory,
  { label: string; shortLabel: string; accent: string; summary: string }
> = {
  frontend: {
    label: "Frontend Development",
    shortLabel: "Frontend",
    accent: "#60A5FA",
    summary: "Crafting responsive, accessible, interactive user interfaces.",
  },
  backend: {
    label: "Backend & API Integration",
    shortLabel: "Backend & API",
    accent: "#A78BFA",
    summary: "Application logic, API integration, and server-side thinking.",
  },
  architecture: {
    label: "Architecture & Development Concepts",
    shortLabel: "Architecture",
    accent: "#38BDF8",
    summary:
      "Practical project exposure and basic familiarity with service-based backends.",
  },
  database: {
    label: "Databases & ORM",
    shortLabel: "Databases",
    accent: "#3FFFA3",
    summary: "Structured relational schemas, ORM access, and document storage.",
  },
  tools: {
    label: "Tools & Design",
    shortLabel: "Tools & Design",
    accent: "#94A3B8",
    summary: "UI design in Figma, version control, API testing, and tooling.",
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
    connections: ["html", "react", "nextjs", "api-comm"],
  },
  {
    id: "react",
    name: "React",
    category: "frontend",
    role: "Component UI Architecture",
    description:
      "Modular component design, state management, role-based UI flows, and reusable design systems.",
    relatedProjects: ["VolunteerConnect"],
    connections: ["javascript", "nextjs", "tailwind", "api-comm"],
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    role: "App Router Framework",
    description:
      "Server/client rendering architecture, dynamic routes, SEO metadata, and responsive frontend delivery.",
    relatedProjects: ["IndiaCorporates", "Portfolio"],
    connections: ["react", "tailwind", "api-comm", "postgresql"],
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
      "Rapid, consistent UI engineering with design tokens, responsive breakpoints, and clean dark/light themes.",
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
      "Structured backend logic, record management applications, and foundational programming workflows.",
    relatedProjects: ["Library Management System"],
    connections: ["api-comm", "mysql", "postgresql"],
  },
  {
    id: "java",
    name: "Java",
    category: "backend",
    role: "Object-Oriented Programming",
    description:
      "Strong OOP fundamentals, structured programming patterns, and Android/application-layer comprehension.",
    relatedProjects: ["MediWise"],
    connections: ["api-comm", "mysql"],
  },
  {
    id: "apis",
    name: "Backend & APIs",
    category: "backend",
    role: "Full-Stack Integration",
    description:
      "Connecting frontend interfaces with REST APIs, structured JSON payloads, validation, and data flows.",
    relatedProjects: ["VolunteerConnect", "RestEZ", "MediWise"],
    connections: [
      "javascript",
      "react",
      "api-comm",
      "microservices",
      "postgresql",
      "postman",
    ],
  },

  // Architecture & Development Concepts (explicitly framed as practical exposure / basic familiarity)
  {
    id: "microservices",
    name: "Microservices Architecture",
    category: "architecture",
    role: "Practical Project Exposure",
    note: "Basic Familiarity",
    description:
      "Practical project exposure and basic familiarity from working on Invocreto at SharpSuite — understanding how a frontend communicates with a microservices-based backend.",
    relatedProjects: ["Invocreto"],
    connections: ["service-arch", "api-comm", "apis"],
  },
  {
    id: "api-comm",
    name: "Frontend–Backend API Communication",
    category: "architecture",
    role: "Integration Concept",
    description:
      "Understanding how frontend applications communicate with backend services and APIs using structured request/response flows.",
    relatedProjects: ["Invocreto", "VolunteerConnect", "RestEZ"],
    connections: ["microservices", "apis", "react", "nextjs", "postman"],
  },
  {
    id: "service-arch",
    name: "Service-Based Architecture",
    category: "architecture",
    role: "Architectural Concept",
    note: "Familiarity",
    description:
      "Conceptual understanding of how modern web applications separate responsibilities across distinct backend services.",
    relatedProjects: ["Invocreto (Exposure)"],
    connections: ["microservices", "api-comm", "docker"],
  },

  // Database & ORM
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "database",
    role: "Relational Data Modeling",
    description:
      "Normalized relational tables, foreign-key relationships, and structured query concepts.",
    relatedProjects: ["VolunteerConnect", "IndiaCorporates (Project Stack)"],
    connections: ["sequelize", "apis", "python", "nextjs"],
  },
  {
    id: "sequelize",
    name: "Sequelize",
    category: "database",
    role: "Relational ORM",
    note: "Project Stack",
    description:
      "ORM used alongside PostgreSQL in the IndiaCorporates project at SharpSuite (distinct from my individual frontend focus).",
    relatedProjects: ["IndiaCorporates (Project Stack)"],
    connections: ["postgresql", "apis"],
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

  // Tools & Design
  {
    id: "figma",
    name: "Figma",
    category: "tools",
    role: "UI/UX Design & Handoff",
    description:
      "Designing website UI layouts from scratch (IndiaCorporates) and translating Figma designs into responsive frontend interfaces (Invocreto & IndiaCorporates).",
    relatedProjects: ["IndiaCorporates", "Invocreto"],
    connections: ["html", "css", "nextjs", "react"],
  },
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
    connections: ["apis", "api-comm", "vscode"],
  },
  {
    id: "docker",
    name: "Docker",
    category: "tools",
    role: "Containerization",
    description:
      "Reproducible development environments and foundational container workflows for full-stack apps.",
    relatedProjects: [],
    connections: ["git", "service-arch", "postgresql", "mongodb"],
  },
];

export const skillCategories: SkillCategory[] = [
  "frontend",
  "backend",
  "architecture",
  "database",
  "tools",
];
