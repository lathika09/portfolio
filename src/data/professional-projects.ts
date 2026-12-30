import type { Project } from "@/types";

/**
 * Single source of truth for Professional Company Projects at SharpSuite Business Solutions LLP.
 * Referenced by both Experience (nested under the two chronological roles) and Projects.
 */
export const professionalProjects: Project[] = [
  {
    slug: "invocreto",
    index: "01",
    title: "Invocreto",
    classification: "professional",
    classificationLabel: "Professional Company Project",
    organization: "SharpSuite Business Solutions LLP",
    domain: "Invoicing and business management software",
    tagline:
      "Invoicing and business management software designed for startups and growing businesses.",
    summary:
      "Current project as Software Developer at SharpSuite — building website interfaces from scratch using Figma designs, integrating frontend components with backend APIs, and working with a microservices-based backend architecture.",
    description:
      "Invocreto is an invoicing and business management software platform designed for startups and growing businesses, developed at SharpSuite Business Solutions LLP. In my current role as Software Developer, I build and improve responsive user interfaces from Figma designs, integrate frontend components with backend APIs, and work alongside a microservices-based backend architecture.",
    category: "frontend",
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
      "UI from Figma",
      "Frontend Development",
      "API Integration",
      "Microservices (Exposure)",
    ],
    techStackHeading: "Confirmed Experience & Exposure",
    problem:
      "Startups and growing businesses need clear, responsive invoicing and business management interfaces that communicate reliably with backend services and APIs.",
    solution:
      "Building and refining responsive, reusable frontend interfaces from Figma designs while integrating components with backend APIs in a microservices-based environment.",
    contributionHeading: "My Responsibilities & Technical Experience",
    contribution: [
      "Built and implemented website user interfaces from scratch using Figma designs.",
      "Developed responsive and reusable frontend components.",
      "Translated UI/UX designs into functional frontend interfaces.",
      "Integrated frontend components with backend APIs.",
      "Worked with a microservices-based backend architecture.",
      "Gained practical experience understanding communication between frontend applications and backend services.",
      "Worked on developing and improving the application's user interface.",
    ],
    features: [
      "Invoicing and business management software for startups and growing businesses.",
      "Live platform at invocreto.com.",
      "Responsive, reusable UI translated from Figma designs.",
    ],
    challenges: [
      "Translating detailed UI/UX designs cleanly into reusable, responsive components.",
      "Understanding communication patterns between frontend views and backend services in a microservices-based system.",
    ],
    architecture: [
      {
        label: "Frontend UI",
        detail:
          "Built from scratch from Figma designs; responsive, reusable components (my focus area)",
        accent: "secondary",
      },
      {
        label: "API Integration",
        detail:
          "Integrating frontend components with backend APIs & service endpoints",
        accent: "highlight",
      },
      {
        label: "Microservices Backend (Exposure)",
        detail:
          "Team-owned microservices-based backend — practical project exposure & familiarity",
        accent: "primary",
      },
    ],
    highlights: [
      "Current project as Software Developer at SharpSuite Business Solutions LLP.",
      "Practical project exposure to frontend-to-microservices communication.",
    ],
    liveUrl: "https://invocreto.com/",
    repositoryUrl: null,
    coverImage: null,
    gallery: [],
    note: "SharpSuite Business Solutions LLP owns the private repository and backend architecture. Microservices is presented strictly as practical project exposure and familiarity, not independent ownership or architecture design.",
  },
  {
    slug: "indiacorporates",
    index: "02",
    title: "IndiaCorporates",
    classification: "professional",
    classificationLabel: "Professional Company Project",
    organization: "SharpSuite Business Solutions LLP",
    domain: "Business registration, compliance & related services",
    tagline:
      "Platform providing business registration, compliance, and related services.",
    summary:
      "Previous project during my 6-month Frontend Developer Internship — created Figma UI designs from scratch, built responsive Home, About, Services, and Tools pages, and contributed to SEO and performance optimization.",
    description:
      "IndiaCorporates is a platform providing business registration, compliance, and related services, developed at SharpSuite Business Solutions LLP. During my 6-month Frontend Developer Internship, I designed website UI layouts from scratch in Figma, converted them into functional responsive pages (Home, About, Services, and Tools), and contributed to frontend UI improvements, SEO optimization, and performance. The project uses Next.js on the frontend with PostgreSQL and Sequelize on the backend.",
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
    techStack: ["Next.js", "PostgreSQL", "Sequelize", "Figma"],
    techStackHeading: "Project Technologies",
    problem:
      "Business registration and compliance platforms require clear visual hierarchy, trustworthy layout design, responsive usability across all screens, and strong search discoverability.",
    solution:
      "Created UI designs from scratch in Figma and implemented responsive Home, About, Services, and Tools pages while contributing to SEO optimization and frontend performance improvements.",
    contributionHeading: "My Responsibilities",
    contribution: [
      "Created website UI designs from scratch using Figma.",
      "Designed website page layouts and user interfaces.",
      "Converted Figma designs into functional frontend interfaces.",
      "Developed Home, About, Services, and Tools pages.",
      "Implemented responsive designs for desktop, tablet, and mobile.",
      "Contributed to SEO optimization.",
      "Worked on frontend UI improvements and performance optimization.",
    ],
    features: [
      "Business registration, compliance, and related services platform.",
      "Home, About, Services, and Tools pages designed in Figma and built responsively.",
      "Live public website at indiacorporates.com.",
    ],
    challenges: [
      "Designing cohesive page layouts from scratch while keeping complex service content approachable.",
      "Maintaining responsive polish across desktop, tablet, and mobile while supporting SEO and performance.",
    ],
    architecture: [
      {
        label: "Design & Frontend (Figma · Next.js)",
        detail:
          "UI design from scratch, Home/About/Services/Tools pages, responsiveness, SEO & performance (my responsibilities)",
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
    note: "Next.js, PostgreSQL, and Sequelize are the confirmed technologies used by the IndiaCorporates project overall. I did not independently develop the entire backend or database architecture.",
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
