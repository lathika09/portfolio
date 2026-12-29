import type { Project } from "@/types";

/**
 * Verified project portfolio records for Lathika Kotian.
 * URLs, exact dates, and any pending details are kept editable (null / TODO) — never fabricated.
 */
export const projects: Project[] = [
  {
    slug: "volunteer-connect",
    index: "01",
    title: "VolunteerConnect",
    tagline:
      "Connecting NGOs and volunteers with structured participation tracking.",
    summary:
      "Role-based volunteer and NGO management platform featuring activity scheduling, participation tracking, and digital certificate workflows.",
    description:
      "VolunteerConnect is a full-stack web platform built to bridge NGOs and volunteers through one coordinated workflow. Organizations can publish and manage activities while volunteers discover opportunities, track participation, and receive completion certificates under role-based access control.",
    category: "fullstack",
    categoryLabel: "Full Stack Web",
    platform: "Web Application",
    status: "completed",
    featured: true,
    role: "Full Stack Developer",
    timeline: "[TODO: Add project dates]",
    accentHex: "#3FFFA3",
    mockupType: "volunteerconnect",
    techStack: ["React", "Tailwind CSS", "PostgreSQL"],
    problem:
      "Volunteer coordination across NGOs often relies on fragmented spreadsheets and manual messaging, making it difficult to enforce role permissions, track attendance reliably, and issue certificates consistently.",
    solution:
      "Designed a unified role-based platform where NGO administrators manage events and volunteer approvals, while volunteers track their registered activities, participation status, and earned certificates from one dashboard.",
    contribution: [
      "Engineered responsive React and Tailwind CSS interfaces tailored to distinct volunteer and NGO workflows.",
      "Modeled relational data entities in PostgreSQL for users, roles, activities, participation logs, and certificates.",
      "Implemented clear navigation paths and structured status views across the participation lifecycle.",
    ],
    features: [
      "Role-based access separation for volunteers and NGO administrators.",
      "Activity creation, listing, and structured event management.",
      "Participation tracking across upcoming and completed drives.",
      "Digital certificate generation and retrieval flow.",
    ],
    challenges: [
      "Keeping UI views clean and distinct across multiple user roles without duplicating component logic.",
      "Designing relational PostgreSQL links so participation updates cleanly feed into certificate eligibility.",
    ],
    architecture: [
      {
        label: "Frontend Layer",
        detail: "React + Tailwind CSS role-aware dashboards & forms",
        accent: "secondary",
      },
      {
        label: "Application Logic",
        detail: "Role-based access checks, activity & certificate workflows",
        accent: "primary",
      },
      {
        label: "Database Layer",
        detail: "PostgreSQL relational schema (users, NGOs, events, records)",
        accent: "highlight",
      },
    ],
    highlights: [
      "Multi-role experience tailored for both NGO organizers and volunteers.",
      "Structured end-to-end journey from discovery to certificate tracking.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    coverImage: null,
    gallery: [],
  },
  {
    slug: "indiacorporates",
    index: "02",
    title: "IndiaCorporates",
    tagline:
      "Translating Figma designs into responsive corporate web experiences.",
    summary:
      "Frontend development internship project at Sharpsuite Business Solutions LLP contributing to the public website, responsive pages, tools, and services.",
    description:
      "During my frontend development internship at Sharpsuite Business Solutions LLP, I contributed to the public-facing website for IndiaCorporates — translating provided Figma designs into responsive web pages and structured UI views covering company tools and services.",
    category: "frontend",
    categoryLabel: "Frontend Internship",
    platform: "Public Website",
    status: "internship",
    featured: true,
    role: "Frontend Development Intern",
    timeline: "[TODO: Add internship dates]",
    accentHex: "#3B82F6",
    mockupType: "indiacorporates",
    techStack: ["Responsive UI", "Figma Implementation", "Frontend Web"],
    problem:
      "Public-facing corporate service portals require consistent visual precision, clear hierarchy across multiple tool and service pages, and reliable responsiveness from desktop monitors down to mobile screens.",
    solution:
      "Implemented responsive frontend layouts faithfully derived from Figma specifications, structuring tools and services sections for readability, visual consistency, and smooth navigation across viewport sizes.",
    contribution: [
      "Translated Figma mockups into clean, responsive public website pages.",
      "Built frontend views and structured sections presenting IndiaCorporates tools and services.",
      "Maintained visual spacing, typography hierarchy, and mobile-to-desktop responsiveness.",
    ],
    features: [
      "Responsive public web pages matching design specifications.",
      "Structured tools and services showcase sections.",
      "Cross-device layout adaptation across desktop, tablet, and mobile viewports.",
      "Reusable interface structure supporting ongoing website updates.",
    ],
    challenges: [
      "Preserving Figma spacing and visual hierarchy consistently across fluid screen widths.",
      "Organizing dense corporate service and tool information into scannable, approachable layouts.",
    ],
    architecture: [
      {
        label: "Design Source",
        detail: "Figma layouts, typography hierarchy & section specs",
        accent: "primary",
      },
      {
        label: "UI Implementation",
        detail: "Responsive frontend pages & reusable content blocks",
        accent: "secondary",
      },
      {
        label: "User Surface",
        detail: "IndiaCorporates public site, tools & services pages",
        accent: "highlight",
      },
    ],
    highlights: [
      "Hands-on industry contribution at Sharpsuite Business Solutions LLP.",
      "Real Figma-to-code delivery across responsive public pages.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    coverImage: null,
    gallery: [],
    note: "Technology stack details can be expanded with exact framework/library details from Sharpsuite if approved for public sharing.",
  },
  {
    slug: "restez",
    index: "03",
    title: "RestEZ",
    tagline:
      "Real-time geolocation restroom finder built for Android with Flutter.",
    summary:
      "Flutter and Dart Android application leveraging real-time geolocation and Firebase to help users locate nearby restrooms with reviews and ratings.",
    description:
      "RestEZ is an Android mobile application built with Flutter and Dart designed to solve an everyday urban mobility need: quickly locating accessible, clean restrooms nearby. It combines real-time geolocation, Firebase backend services, detailed facility information, and community reviews and ratings.",
    category: "mobile",
    categoryLabel: "Mobile App",
    platform: "Android (Flutter)",
    status: "completed",
    featured: true,
    role: "Mobile App Developer",
    timeline: "[TODO: Add project dates]",
    accentHex: "#7C3AED",
    mockupType: "restez",
    techStack: ["Flutter", "Dart", "Firebase", "Geolocation"],
    problem:
      "Travelers and commuters often struggle to quickly find clean, nearby public restrooms with reliable information about accessibility, amenities, and real user feedback.",
    solution:
      "Built a mobile-first Android app powered by real-time geolocation and Firebase that surfaces nearby restroom entries alongside detailed info cards, community ratings, and user reviews.",
    contribution: [
      "Built Android UI screens and interactive navigation flows using Flutter and Dart.",
      "Integrated real-time geolocation services to contextualize nearby restroom discovery.",
      "Connected Firebase for live restroom records, ratings, and review storage.",
    ],
    features: [
      "Real-time geolocation-based nearby restroom discovery.",
      "Detailed restroom information panels for quick decision making.",
      "Community star ratings and written user reviews.",
      "Mobile-first interface designed for fast one-handed use.",
    ],
    challenges: [
      "Handling location updates cleanly while keeping map/list views responsive on mobile.",
      "Structuring Firebase records to retrieve facility details and reviews efficiently.",
    ],
    architecture: [
      {
        label: "Mobile Client",
        detail: "Flutter & Dart Android UI with location-aware screens",
        accent: "primary",
      },
      {
        label: "Location Services",
        detail: "Real-time geolocation lookup for nearby entries",
        accent: "secondary",
      },
      {
        label: "Cloud Backend",
        detail: "Firebase storage for restroom info, ratings & reviews",
        accent: "highlight",
      },
    ],
    highlights: [
      "Combines real-time location context with community-driven reviews.",
      "Cross-layer mobile build integrating UI, device GPS, and Firebase.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    coverImage: null,
    gallery: [],
  },
  {
    slug: "mediwise",
    index: "04",
    title: "MediWise",
    tagline:
      "Streamlining patient–doctor appointments and digital prescriptions.",
    summary:
      "Android healthcare application connecting patients and doctors with appointment scheduling, digital prescriptions, and structured healthcare interactions.",
    description:
      "MediWise is an Android healthcare application designed to simplify everyday interactions between patients and doctors. The platform centers on structured appointment management, digital prescription access, and clear communication flows tailored to both patient and practitioner perspectives.",
    category: "mobile",
    categoryLabel: "Healthcare Android App",
    platform: "Android",
    status: "completed",
    featured: true,
    role: "Developer",
    timeline: "[TODO: Add project dates]",
    accentHex: "#38BDF8",
    mockupType: "mediwise",
    techStack: ["Android", "[TODO: Confirm exact stack]"],
    problem:
      "Patients frequently juggle paper prescriptions, unclear appointment schedules, and disconnected communication channels when coordinating routine care with doctors.",
    solution:
      "Created a centralized Android experience supporting both patient and doctor journeys — organizing appointments, prescription records, and core healthcare interactions into clear mobile screens.",
    contribution: [
      "Designed and developed mobile screens supporting patient and doctor workflows.",
      "Structured appointment booking and prescription viewing experiences.",
      "[TODO: Add exact language, database, or Firebase/API details used in MediWise.]",
    ],
    features: [
      "Dedicated patient and doctor interaction flows.",
      "Appointment scheduling and status overview.",
      "Prescription records accessible in one structured view.",
      "Clear healthcare-oriented mobile hierarchy.",
    ],
    challenges: [
      "Balancing simplicity for patients with clear scheduling/prescription context for doctors.",
      "Presenting sensitive medical records cleanly on compact mobile screens.",
    ],
    architecture: [
      {
        label: "User Roles",
        detail: "Patient & Doctor mobile entry flows",
        accent: "secondary",
      },
      {
        label: "Core Workflows",
        detail: "Appointments, prescription records & care interactions",
        accent: "primary",
      },
      {
        label: "Data Layer",
        detail: "[TODO: Confirm backend / database technology used]",
        accent: "highlight",
      },
    ],
    highlights: [
      "Dual-audience Android healthcare workflow.",
      "Brings appointments and prescriptions into one mobile surface.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    coverImage: null,
    gallery: [],
    note: "Exact mobile tech stack and backend details are marked editable so only verified technologies are listed.",
  },
  {
    slug: "latzio",
    index: "05",
    title: "LatZio",
    tagline: "Social media web application built for connected digital feeds.",
    summary:
      "A social media web application exploring modern feed layouts, interactive user experiences, and web-based social workflows.",
    description:
      "LatZio is a social media web application focused on bringing core social interaction patterns into a clean, responsive browser experience. Exact technology details and feature breakdowns remain editable so every listed detail reflects the verified implementation.",
    category: "fullstack",
    categoryLabel: "Social Web App",
    platform: "Web Application",
    status: "completed",
    featured: true,
    role: "Developer",
    timeline: "[TODO: Add project dates]",
    accentHex: "#A855F7",
    mockupType: "latzio",
    techStack: ["Web Application", "[TODO: Confirm exact stack]"],
    problem:
      "Building an engaging social web experience requires clear content hierarchy, intuitive feed navigation, and responsive UI states that stay legible across devices.",
    solution:
      "Developed a browser-based social media application organizing profiles, feeds, and social interactions inside a modern, approachable interface.",
    contribution: [
      "Designed and implemented the LatZio social web interface.",
      "[TODO: Add specific frontend, backend, and database contributions from your project notes.]",
    ],
    features: [
      "Social feed browsing layout.",
      "Structured profile and post presentation.",
      "[TODO: Add verified features such as authentication, likes, comments, or uploads.]",
    ],
    challenges: [
      "Keeping social content feeds balanced and readable across desktop and mobile screens.",
      "[TODO: Add specific technical challenge encountered while building LatZio.]",
    ],
    architecture: [
      {
        label: "Web Client",
        detail: "Responsive browser UI for feed & user interactions",
        accent: "primary",
      },
      {
        label: "Application Layer",
        detail: "[TODO: Add verified backend / routing framework]",
        accent: "secondary",
      },
      {
        label: "Storage",
        detail: "[TODO: Add verified database / media storage]",
        accent: "highlight",
      },
    ],
    highlights: [
      "Verified social media web application project.",
      "Editable specification ready for final stack & feature confirmation.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    coverImage: null,
    gallery: [],
    note: "Tech stack and feature list are intentionally kept editable until you confirm the exact implementation details.",
  },
  {
    slug: "library-management-system",
    index: "06",
    title: "Library Management System",
    tagline: "Structured Python record system for books and student accounts.",
    summary:
      "Python-based application designed to streamline book catalog management, student records, and core library tracking operations.",
    description:
      "The Library Management System is a Python-based application focused on making everyday library administration organized and reliable. It handles core book inventory and student record management workflows, reducing manual tracking overhead.",
    category: "python",
    categoryLabel: "Python Application",
    platform: "Desktop / Console Application",
    status: "completed",
    featured: true,
    role: "Python Developer",
    timeline: "[TODO: Add project dates]",
    accentHex: "#60A5FA",
    mockupType: "library",
    techStack: ["Python", "[TODO: Confirm DB / GUI if used]"],
    problem:
      "Manual paper registers make searching book availability, tracking student records, and updating borrow/return entries slow and prone to errors.",
    solution:
      "Built a structured Python application centralizing book catalog entries and student record operations into predictable, searchable management flows.",
    contribution: [
      "Implemented core Python logic for managing book inventory and student records.",
      "Structured readable, maintainable operations for updating and retrieving records.",
    ],
    features: [
      "Book catalog entry, lookup, and management.",
      "Student record tracking and maintenance.",
      "Structured issue/return workflow support.",
      "Clean separation between record logic and display.",
    ],
    challenges: [
      "Ensuring reliable record validation and clean edge-case handling across CRUD operations.",
      "Organizing modular Python code so inventory and student operations stay easy to maintain.",
    ],
    architecture: [
      {
        label: "User Interface",
        detail: "Structured input & lookup interface",
        accent: "secondary",
      },
      {
        label: "Core Engine",
        detail: "Python application logic for book & student records",
        accent: "primary",
      },
      {
        label: "Persistence",
        detail: "[TODO: Confirm file / SQL storage used]",
        accent: "highlight",
      },
    ],
    highlights: [
      "Focused Python application solving practical record-keeping workflows.",
      "Demonstrates structured programming and data organization fundamentals.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    coverImage: null,
    gallery: [],
  },
];

export const upcomingProjects = [
  {
    name: "Linkly",
    status: "In development",
    note: "Case study will be published after implementation is complete.",
  },
  {
    name: "SupportPilot",
    status: "In development",
    note: "Case study will be published after implementation is complete.",
  },
] as const;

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
