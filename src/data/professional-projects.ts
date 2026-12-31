import type { Project } from "@/types";

/**
 * Single source of truth for Professional Projects at SharpSuite Business Solutions LLP.
 * Referenced identically by both the Experience and Projects sections.
 */
export const professionalProjects: Project[] = [
  {
    slug: "invocreto",
    index: "01",
    title: "Invocreto",
    classification: "professional",
    classificationLabel: "Professional Project",
    organization: "SharpSuite Business Solutions LLP",
    domain: "Invoicing and business management software",
    tagline:
      "An invoicing and business management software platform for startups and growing businesses.",
    summary:
      "Current project as Software Developer at SharpSuite — Figma-based UI built from scratch, Angular frontend development, backend API integration, Express.js services, and practical experience with RabbitMQ in a microservices architecture.",
    description:
      "Invocreto is an invoicing and business management software platform for startups and growing businesses, built at SharpSuite Business Solutions LLP. In my current role as Software Developer, I built UI interfaces from scratch using Figma designs, developed responsive Angular frontend components, integrated backend APIs, worked with Express.js-based backend services, and gained practical project experience with RabbitMQ in a microservices-based architecture.",
    category: "fullstack",
    categoryLabel: "Professional Project · Current",
    platform: "Web Application",
    status: "current",
    statusLabel: "Current Project",
    featured: true,
    role: "Software Developer",
    timeline: "Current Role",
    accentHex: "#3FFFA3",
    mockupType: "invocreto",
    techStack: [
      "Angular",
      "Express.js",
      "RabbitMQ",
      "Microservices Architecture",
    ],
    techStackHeading: "Technology Stack",
    problem:
      "Startups and growing businesses need reliable invoicing and business management workflows backed by modular, service-oriented backend systems.",
    solution:
      "Built responsive, reusable Angular interfaces from Figma designs integrated with Express.js backend APIs and RabbitMQ-powered service communication inside a microservices-based architecture.",
    contributionHeading: "My Responsibilities & Contributions",
    contribution: [
      "Built website user interfaces from scratch using Figma designs.",
      "Developed frontend interfaces using Angular.",
      "Created responsive and reusable UI components.",
      "Integrated frontend components with backend APIs.",
      "Worked with Express.js-based backend services.",
      "Worked with RabbitMQ in a microservices-based architecture.",
      "Gained practical experience understanding communication between frontend applications and backend services.",
    ],
    features: [
      "Invoicing and business management software for startups and growing businesses.",
      "Angular frontend with reusable, responsive UI built from Figma designs.",
      "API communication across Express.js services and RabbitMQ messaging in a microservices architecture.",
      "Live website at invocreto.com.",
    ],
    challenges: [
      "Translating complex invoicing UI/UX designs cleanly into reusable Angular components.",
      "Understanding asynchronous service communication patterns using RabbitMQ inside a microservices-based backend.",
    ],
    architecture: [
      {
        label: "Frontend (Angular)",
        detail:
          "UI built from scratch from Figma; responsive, reusable components",
        accent: "secondary",
      },
      {
        label: "Services & Messaging (Express.js · RabbitMQ)",
        detail:
          "Express.js backend APIs with RabbitMQ messaging & service communication",
        accent: "highlight",
      },
      {
        label: "Microservices Architecture (Exposure)",
        detail:
          "Practical project experience working within a team-owned microservices system",
        accent: "primary",
      },
    ],
    highlights: [
      "Current professional project as Software Developer at SharpSuite Business Solutions LLP.",
      "Practical experience with Angular, Express.js, RabbitMQ, and microservices architecture.",
    ],
    liveUrl: "https://invocreto.com/",
    repositoryUrl: null,
    coverImage: null,
    gallery: [],
    note: "SharpSuite Business Solutions LLP owns the private codebase and architecture. Microservices is presented strictly as practical project experience, not independent ownership of the entire system architecture.",
  },
  {
    slug: "indiacorporates",
    index: "02",
    title: "IndiaCorporates",
    classification: "professional",
    classificationLabel: "Professional Project",
    organization: "SharpSuite Business Solutions LLP",
    domain: "Business registration, compliance & related services",
    tagline:
      "A platform providing business registration, compliance, and related services.",
    summary:
      "Previous project during my 6-month Frontend Developer Internship — created Figma UI designs from scratch, built responsive Home, About, Services, and Tools pages, and contributed to SEO and frontend performance optimization.",
    description:
      "IndiaCorporates is a platform providing business registration, compliance, and related services, developed at SharpSuite Business Solutions LLP. During my 6-month Frontend Developer Internship, I created website UI designs from scratch using Figma, converted them into responsive Home, About, Services, and Tools pages, and contributed to SEO optimization and frontend performance improvements. The project uses Next.js, PostgreSQL, and Sequelize ORM.",
    category: "frontend",
    categoryLabel: "Professional Project · Previous",
    platform: "Public Website",
    status: "previous",
    statusLabel: "Previous Project",
    featured: true,
    role: "Frontend Developer Intern (6 months)",
    timeline: "Previous Role · 6-month Internship",
    accentHex: "#60A5FA",
    mockupType: "indiacorporates",
    techStack: ["Next.js", "PostgreSQL", "Sequelize"],
    techStackHeading: "Project Technologies",
    problem:
      "Business registration and compliance platforms require clear visual hierarchy, trustworthy layout design, responsive usability across all screens, and strong search discoverability.",
    solution:
      "Created UI designs from scratch in Figma and implemented responsive Home, About, Services, and Tools pages while contributing to SEO optimization and frontend performance improvements.",
    contributionHeading: "My Responsibilities & Contributions",
    contribution: [
      "Created website UI designs from scratch using Figma.",
      "Designed page layouts and user interfaces.",
      "Converted Figma designs into functional frontend interfaces.",
      "Developed Home, About, Services, and Tools pages.",
      "Implemented responsive layouts for desktop, tablet, and mobile.",
      "Contributed to SEO optimization.",
      "Worked on frontend UI improvements and performance optimization.",
    ],
    features: [
      "Business registration, compliance, and related services platform.",
      "Home, About, Services, and Tools pages designed in Figma and built responsively.",
      "Live website at indiacorporates.com.",
    ],
    challenges: [
      "Designing cohesive page layouts from scratch while keeping compliance and service content easy to scan.",
      "Maintaining responsive polish across desktop, tablet, and mobile while supporting SEO and performance.",
    ],
    architecture: [
      {
        label: "Design & Frontend (Figma · Next.js)",
        detail:
          "UI design from scratch, Home/About/Services/Tools pages, responsiveness, SEO & performance",
        accent: "secondary",
      },
      {
        label: "ORM (Sequelize)",
        detail: "Project technology for relational data access",
        accent: "primary",
      },
      {
        label: "Database (PostgreSQL)",
        detail: "Project technology for structured backend storage",
        accent: "highlight",
      },
    ],
    highlights: [
      "Previous project during my 6-month Frontend Developer Internship at SharpSuite.",
      "End-to-end UI contribution from scratch Figma design to live responsive web pages.",
    ],
    liveUrl: "https://indiacorporates.com/",
    repositoryUrl: null,
    coverImage: null,
    gallery: [],
    note: "Next.js, PostgreSQL, and Sequelize are the confirmed technologies used by the IndiaCorporates project overall. I did not independently develop the complete backend or database architecture.",
  },
];

export function getProfessionalProjects(): Project[] {
  return professionalProjects;
}

export function getProfessionalProjectBySlug(
  slug: string,
): Project | undefined {
  return professionalProjects.find((p) => p.slug === slug);
}
