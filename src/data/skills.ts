import type { Skill, SkillCategory } from "@/types";

export const skillCategoryMeta: Record<
  SkillCategory,
  { label: string; shortLabel: string; accent: string; summary: string }
> = {
  languages: {
    label: "Programming Languages",
    shortLabel: "Languages",
    accent: "#F59E0B",
    summary: "Core languages used across web, scripting, and OOP applications.",
  },
  frontend: {
    label: "Frontend Development",
    shortLabel: "Frontend",
    accent: "#60A5FA",
    summary: "Building responsive, accessible, modern user interfaces.",
  },
  backend: {
    label: "Backend Development",
    shortLabel: "Backend",
    accent: "#A78BFA",
    summary: "Server-side application logic and Express.js services.",
  },
  apis: {
    label: "API Technologies",
    shortLabel: "APIs",
    accent: "#38BDF8",
    summary: "Frontend-to-backend integration with REST APIs and GraphQL.",
  },
  database: {
    label: "Databases",
    shortLabel: "Databases",
    accent: "#3FFFA3",
    summary: "Relational data modeling and SQL storage systems.",
  },
  baas: {
    label: "BaaS (Backend as a Service)",
    shortLabel: "BaaS",
    accent: "#FB923C",
    summary: "Managed backend services for real-time and mobile apps.",
  },
  orm: {
    label: "ORM",
    shortLabel: "ORM",
    accent: "#34D399",
    summary: "Object-relational mapping for relational databases.",
  },
  architecture: {
    label: "Architecture & Messaging",
    shortLabel: "Architecture",
    accent: "#818CF8",
    summary:
      "Practical project exposure to microservices architecture and RabbitMQ messaging.",
  },
  templating: {
    label: "Templating",
    shortLabel: "Templating",
    accent: "#E879F9",
    summary: "Dynamic HTML templates for generated PDFs and emails.",
  },
  tools: {
    label: "Tools & Design",
    shortLabel: "Tools & Design",
    accent: "#94A3B8",
    summary: "Version control, containerization, and UI/UX design.",
  },
  other: {
    label: "Other",
    shortLabel: "Other",
    accent: "#2DD4BF",
    summary: "Search engine optimization and web discoverability.",
  },
};

/**
 * Exact verified technical skills table — no invented proficiency bars or scores.
 */
export const skills: Skill[] = [
  // Programming Languages
  {
    id: "javascript",
    name: "JavaScript",
    category: "languages",
    role: "Programming Language",
    description:
      "Core ES6+ language powering frontend applications, API integration, and backend logic.",
    relatedProjects: ["Invocreto", "IndiaCorporates", "VolunteerConnect"],
    connections: ["angular", "react", "nextjs", "expressjs", "rest-api"],
  },
  {
    id: "python",
    name: "Python",
    category: "languages",
    role: "Programming Language",
    description:
      "Used for structured record management applications and backend programming logic.",
    relatedProjects: ["Library Management System"],
    connections: ["mysql", "postgresql"],
  },
  {
    id: "java",
    name: "Java",
    category: "languages",
    role: "Programming Language",
    description:
      "Object-oriented programming fundamentals and structured application development.",
    relatedProjects: ["MediWise"],
    connections: ["mysql", "rest-api"],
  },

  // Frontend Development
  {
    id: "angular",
    name: "Angular",
    category: "frontend",
    role: "Frontend Framework",
    description:
      "Developing responsive, reusable frontend interfaces and API-connected components on Invocreto.",
    relatedProjects: ["Invocreto"],
    connections: ["javascript", "rest-api", "expressjs", "figma"],
  },
  {
    id: "react",
    name: "React.js",
    category: "frontend",
    role: "UI Library",
    description:
      "Modular component architecture, state management, and role-based web dashboards.",
    relatedProjects: ["VolunteerConnect", "Portfolio"],
    connections: ["nextjs", "javascript", "tailwind", "rest-api"],
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    role: "React Web Framework",
    description:
      "App Router architecture, responsive pages, and SEO optimization on IndiaCorporates and this portfolio.",
    relatedProjects: ["IndiaCorporates", "Portfolio"],
    connections: ["react", "tailwind", "seo", "postgresql"],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "frontend",
    role: "Utility-First Styling",
    description:
      "Consistent design tokens, responsive breakpoints, and Dark/Light theme styling.",
    relatedProjects: ["VolunteerConnect", "Portfolio"],
    connections: ["react", "nextjs", "figma"],
  },

  // Backend Development
  {
    id: "expressjs",
    name: "Express.js",
    category: "backend",
    role: "Backend Framework",
    description:
      "Worked with Express.js-based backend services on Invocreto supporting frontend API communication.",
    relatedProjects: ["Invocreto"],
    connections: ["javascript", "rest-api", "microservices", "rabbitmq"],
  },

  // API Technologies
  {
    id: "rest-api",
    name: "REST API Integration",
    category: "apis",
    role: "API Technology",
    description:
      "Connecting frontend components with backend APIs and structured request/response workflows.",
    relatedProjects: ["Invocreto", "VolunteerConnect", "RestEZ"],
    connections: ["angular", "react", "expressjs", "graphql"],
  },
  {
    id: "graphql",
    name: "GraphQL",
    category: "apis",
    role: "API Query Language",
    description:
      "Structured schema-based API querying for flexible frontend data fetching.",
    relatedProjects: [],
    connections: ["rest-api", "expressjs", "react"],
  },

  // Databases
  {
    id: "mysql",
    name: "MySQL",
    category: "database",
    role: "Relational Database",
    description:
      "Structured SQL querying, relational schema design, and record management.",
    relatedProjects: ["Library Management System"],
    connections: ["postgresql", "python", "java"],
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "database",
    role: "Relational Database",
    description:
      "Normalized relational tables and structured data storage across VolunteerConnect and IndiaCorporates.",
    relatedProjects: ["VolunteerConnect", "IndiaCorporates"],
    connections: ["sequelize", "mysql", "nextjs"],
  },

  // BaaS
  {
    id: "firebase",
    name: "Firebase",
    category: "baas",
    role: "Backend as a Service",
    description:
      "Cloud backend powering real-time restroom records, reviews, ratings, and moderation in RestEZ.",
    relatedProjects: ["RestEZ"],
    connections: ["rest-api", "javascript"],
  },

  // ORM
  {
    id: "sequelize",
    name: "Sequelize",
    category: "orm",
    role: "Relational ORM",
    note: "Project Tech",
    description:
      "ORM used alongside PostgreSQL in the IndiaCorporates project at SharpSuite.",
    relatedProjects: ["IndiaCorporates"],
    connections: ["postgresql", "expressjs"],
  },

  // Architecture & Messaging
  {
    id: "microservices",
    name: "Microservices",
    category: "architecture",
    role: "Practical Project Exposure",
    note: "Basic Familiarity",
    description:
      "Practical project exposure and basic familiarity working on Invocreto at SharpSuite — understanding communication between frontend and service-based backends.",
    relatedProjects: ["Invocreto"],
    connections: ["rabbitmq", "expressjs", "rest-api"],
  },
  {
    id: "rabbitmq",
    name: "RabbitMQ",
    category: "architecture",
    role: "Messaging Broker",
    description:
      "Worked with RabbitMQ as part of the messaging and service communication architecture on Invocreto.",
    relatedProjects: ["Invocreto"],
    connections: ["microservices", "expressjs"],
  },

  // Templating
  {
    id: "ejs",
    name: "EJS (PDF and Email Templates)",
    category: "templating",
    role: "Server-Side Templating",
    description:
      "Dynamic embedded JavaScript templates for generating structured PDF documents and transactional emails.",
    relatedProjects: [],
    connections: ["expressjs", "javascript"],
  },

  // Tools & Design
  {
    id: "git",
    name: "Git",
    category: "tools",
    role: "Version Control",
    description:
      "Branching workflows, commit hygiene, and collaborative source code management.",
    relatedProjects: ["All Projects"],
    connections: ["docker", "figma"],
  },
  {
    id: "docker",
    name: "Docker",
    category: "tools",
    role: "Containerization",
    description:
      "Consistent development environments and container-based application workflows.",
    relatedProjects: [],
    connections: ["git", "microservices", "postgresql"],
  },
  {
    id: "figma",
    name: "Figma",
    category: "tools",
    role: "UI/UX Design",
    description:
      "Designing website UI layouts from scratch (IndiaCorporates) and translating Figma designs into frontend interfaces (Invocreto & IndiaCorporates).",
    relatedProjects: ["IndiaCorporates", "Invocreto"],
    connections: ["angular", "nextjs", "tailwind"],
  },

  // Other
  {
    id: "seo",
    name: "SEO",
    category: "other",
    role: "Search Optimization",
    description:
      "Semantic HTML, metadata, performance optimization, and search visibility improvements contributed on IndiaCorporates.",
    relatedProjects: ["IndiaCorporates", "Portfolio"],
    connections: ["nextjs"],
  },
];

export const skillCategories: SkillCategory[] = [
  "languages",
  "frontend",
  "backend",
  "apis",
  "database",
  "baas",
  "orm",
  "architecture",
  "templating",
  "tools",
  "other",
];
