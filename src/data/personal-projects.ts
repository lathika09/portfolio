import type { Project } from "@/types";

/**
 * Single source of truth for independently developed Personal Projects.
 * Company projects (Invocreto, IndiaCorporates) live exclusively in professional-projects.ts.
 * Unconfirmed builds (PixelForge, Linkly, SupportPilot) are intentionally excluded.
 */
export const personalProjects: Project[] = [
  {
    slug: "volunteer-connect",
    index: "01",
    title: "VolunteerConnect",
    classification: "personal",
    classificationLabel: "Personal Project",
    tagline:
      "Dual-portal platform connecting NGOs and volunteers with analytics & certificates.",
    summary:
      "Full-stack React, Tailwind CSS, and PostgreSQL web platform featuring VolunteerHub and NGO Portal dashboards, multi-step wizards, venue maps, participation tracking, and certificate generation.",
    description:
      "VolunteerConnect is a dual-role personal web platform verified across 10+ screens. Volunteers register, complete a 4-step profile wizard, browse feeds and NGOs, track completed hours and activities with charts, and download certificates. NGOs manage profiles, publish opportunities via a 7-step activity wizard with schedule/venue maps/gallery/rules, manage registered volunteers, and generate completion certificates.",
    category: "fullstack",
    categoryLabel: "Full Stack Web",
    platform: "Web Application",
    status: "completed",
    statusLabel: "Completed",
    featured: true,
    role: "Full Stack Developer",
    timeline: "[TODO: Add project dates]",
    accentHex: "#3FFFA3",
    mockupType: "volunteerconnect",
    techStack: ["React", "Tailwind CSS", "PostgreSQL"],
    techStackHeading: "Technology Stack",
    problem:
      "Volunteer coordination across NGOs often relies on fragmented spreadsheets and manual messaging, making it difficult to enforce role permissions, track participation hours reliably, and issue certificates consistently.",
    solution:
      "Built distinct VolunteerHub and NGO Portal experiences backed by PostgreSQL — including onboarding wizards, interactive analytics charts, activity feeds, venue maps, comment threads, and certificate generation.",
    contributionHeading: "Key Contributions",
    contribution: [
      "Built responsive React and Tailwind CSS portals for both Volunteers (VolunteerHub) and NGOs (NGO Portal).",
      "Implemented multi-step onboarding & activity creation wizards (4-step volunteer profile, 7-step NGO activity form).",
      "Modeled PostgreSQL relationships linking users, NGOs, activities, volunteer status, comments, galleries, and certificates.",
    ],
    features: [
      "Dual dashboards: VolunteerHub (hours, activities joined, certificates, charts) and NGO Portal (beneficiaries, projects, trends).",
      "Volunteer Feed, Explore NGOs directory, My Activity tracker, and Security Settings.",
      "7-step Create Activity wizard with schedule, timezone, venue location map, rules, requirements, and gallery.",
      "Registered volunteer management with participation status tracking and Generate Certificate action.",
    ],
    challenges: [
      "Maintaining clean component reuse across two rich, role-separated portal dashboards.",
      "Handling multi-step wizard validation and relational PostgreSQL records across activities and certificates.",
    ],
    architecture: [
      {
        label: "Dual Frontend Portals",
        detail: "React + Tailwind CSS (VolunteerHub & NGO Portal + wizards)",
        accent: "secondary",
      },
      {
        label: "Workflow Engine",
        detail:
          "Role-based access, activity feeds, status & certificate generation",
        accent: "primary",
      },
      {
        label: "Database Layer",
        detail:
          "PostgreSQL relational schema (users, NGOs, activities, participation)",
        accent: "highlight",
      },
    ],
    highlights: [
      "Documented end-to-end across dual dashboards, wizards, maps, and certificates.",
      "Complete lifecycle from account creation to certificate download.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    coverImage: null,
    gallery: [],
  },
  {
    slug: "restez",
    index: "02",
    title: "RestEZ",
    classification: "personal",
    classificationLabel: "Personal Project",
    tagline:
      "Real-time geolocation restroom locator with accessibility filters & admin moderation.",
    summary:
      "Flutter, Dart, and Firebase Android app featuring nearby restroom discovery, handicapped accessibility filters, route navigation, reviews/ratings analytics, issue reporting, and an Admin moderation panel.",
    description:
      "RestEZ solves an everyday urban mobility need through dual User and Admin Android flows. Users discover nearby restrooms on a live map, filter by accessibility (such as Handicapped), view detailed amenities/hours/photos, navigate directly to the location, rate and post photo reviews, report issues, and suggest new restrooms using GPS coordinates. Admins manage existing entries, review reported issues, and verify/approve user-suggested locations.",
    category: "mobile",
    categoryLabel: "Mobile App",
    platform: "Android (Flutter)",
    status: "completed",
    statusLabel: "Completed",
    featured: true,
    role: "Mobile App Developer",
    timeline: "[TODO: Add project dates]",
    accentHex: "#A78BFA",
    mockupType: "restez",
    techStack: ["Flutter", "Dart", "Firebase", "Geolocation"],
    techStackHeading: "Technology Stack",
    problem:
      "Travelers and commuters often struggle to quickly locate clean, accessible public restrooms nearby with verified ratings, opening hours, and directions.",
    solution:
      "Built a dual-role Flutter & Firebase Android application combining live GPS discovery, accessibility filtering, route navigation, rating breakdowns, issue reporting, and admin verification workflows.",
    contributionHeading: "Key Contributions",
    contribution: [
      "Engineered User and Admin mobile flows using Flutter and Dart.",
      "Integrated live geolocation, distance lookup, map filtering, and route navigation screens.",
      "Connected Firebase for restroom details, star-rating analytics, photo reviews, issue reports, and suggestion verification.",
    ],
    features: [
      "User / Admin chooser with live nearby restroom map and category filter (e.g. Handicapped).",
      "Restroom details (About, Reviews, Photos), rating distribution bars, likes, and photo review submission.",
      "Turn-by-turn route navigation preview, issue reporting, and GPS-based Suggest New Restroom workflow.",
      "Admin dashboard to add/edit/delete restrooms, approve/reject suggestions, and resolve reported issues.",
    ],
    challenges: [
      "Integrating live device GPS coordinates smoothly with map markers, filters, and route views.",
      "Coordinating pending/verified moderation states in Firebase across user suggestions and admin listings.",
    ],
    architecture: [
      {
        label: "Mobile Client",
        detail: "Flutter & Dart dual User / Admin Android screens",
        accent: "primary",
      },
      {
        label: "Location & Routing",
        detail: "Real-time geolocation, filtering & navigation routes",
        accent: "secondary",
      },
      {
        label: "Cloud Backend",
        detail: "Firebase storage for restrooms, reviews, issues & approvals",
        accent: "highlight",
      },
    ],
    highlights: [
      "Verified dual-role User & Admin application workflow.",
      "Combines real-time maps, community ratings, and moderation.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    coverImage: null,
    gallery: [],
  },
  {
    slug: "mediwise",
    index: "03",
    title: "MediWise",
    classification: "personal",
    classificationLabel: "Personal Project",
    tagline:
      "Patient & doctor Android app with appointments, PDF prescriptions & real-time chat.",
    summary:
      "Android healthcare application connecting patients and doctors with city/specialty search, appointment scheduling, editable prescriptions with PDF export, and in-app chat.",
    description:
      "MediWise streamlines patient–doctor care across complete dual-role Android workflows. Patients select their city, browse doctor categories (General, Cardiology, Dermatology, etc.), inspect doctor profiles and availability, book time-slotted appointments, and chat directly with doctors. Doctors manage their profile/schedules, confirm or cancel appointment requests, view patient lists, create/edit prescriptions, and export prescriptions directly as shareable PDFs.",
    category: "mobile",
    categoryLabel: "Healthcare Android App",
    platform: "Android",
    status: "completed",
    statusLabel: "Completed",
    featured: true,
    role: "Developer",
    timeline: "[TODO: Add project dates]",
    accentHex: "#60A5FA",
    mockupType: "mediwise",
    techStack: ["Android", "PDF Prescriptions", "Real-time Chat"],
    techStackHeading: "Confirmed Features & Platform",
    problem:
      "Patients frequently juggle paper prescriptions, unclear appointment schedules, and disconnected communication channels when coordinating routine care with doctors.",
    solution:
      "Created a centralized Android app supporting both Patient and Doctor journeys — integrating doctor discovery, appointment confirmation flows, editable prescriptions with PDF export, and live chat.",
    contributionHeading: "Key Contributions",
    contribution: [
      "Built complete Patient and Doctor screens including onboarding, auth, dashboards, and profiles.",
      "Implemented appointment booking and doctor-side confirm/cancel scheduling flows.",
      "Integrated prescription creation/editing, PDF export generation, and real-time patient–doctor chat.",
    ],
    features: [
      "Patient / Doctor role chooser, splash screen, sign up, and login flows.",
      "Patient city/specialty search, detailed doctor profile view, and time-slot appointment booking.",
      "Doctor availability editor, appointment requests (Confirm / Cancel), and searchable patient list.",
      "Add/edit prescriptions with medicine & dosage, one-tap Create PDF export, and real-time messaging chat.",
    ],
    challenges: [
      "Keeping dual-role navigation intuitive while maintaining crisp separation between patient and doctor actions.",
      "Formatting medical prescription data reliably into printable, shareable PDF documents.",
    ],
    architecture: [
      {
        label: "Dual User Flows",
        detail: "Patient & Doctor Android dashboards & scheduling",
        accent: "secondary",
      },
      {
        label: "Care Utilities",
        detail: "Prescription editor, PDF export & live messaging chat",
        accent: "primary",
      },
      {
        label: "Data Layer",
        detail: "[TODO: Confirm exact backend/DB stack used in MediWise]",
        accent: "highlight",
      },
    ],
    highlights: [
      "End-to-end care journey including live chat and PDF prescriptions.",
      "Complete dual-audience Android UX documented across 15+ screens.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    coverImage: null,
    gallery: [],
  },
  {
    slug: "latzio",
    index: "04",
    title: "LatZio",
    classification: "personal",
    classificationLabel: "Personal Project",
    tagline: "Social media web application built for connected digital feeds.",
    summary:
      "A social media web application exploring modern feed layouts, interactive user experiences, and web-based social workflows.",
    description:
      "LatZio is a social media web application focused on bringing core social interaction patterns into a clean, responsive browser experience. Exact technology details and feature breakdowns remain editable so every listed detail reflects the verified implementation.",
    category: "fullstack",
    categoryLabel: "Social Web App",
    platform: "Web Application",
    status: "completed",
    statusLabel: "Completed",
    featured: true,
    role: "Developer",
    timeline: "[TODO: Add project dates]",
    accentHex: "#A855F7",
    mockupType: "latzio",
    techStack: ["Web Application", "[TODO: Confirm exact stack]"],
    techStackHeading: "Technology Stack",
    problem:
      "Building an engaging social web experience requires clear content hierarchy, intuitive feed navigation, and responsive UI states that stay legible across devices.",
    solution:
      "Developed a browser-based social media application organizing profiles, feeds, and social interactions inside a modern, approachable interface.",
    contributionHeading: "Key Contributions",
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
      "Personal social media web application project.",
      "Editable specification ready for final stack confirmation.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    coverImage: null,
    gallery: [],
  },
  {
    slug: "library-management-system",
    index: "05",
    title: "Library Management System",
    classification: "personal",
    classificationLabel: "Personal Project",
    tagline: "Structured Python record system for books and student accounts.",
    summary:
      "Python-based application designed to streamline book catalog management, student records, and core library tracking operations.",
    description:
      "The Library Management System is a Python-based application focused on making everyday library administration organized and reliable. It handles core book inventory and student record management workflows, reducing manual tracking overhead.",
    category: "python",
    categoryLabel: "Python Application",
    platform: "Desktop / Console Application",
    status: "completed",
    statusLabel: "Completed",
    featured: true,
    role: "Python Developer",
    timeline: "[TODO: Add project dates]",
    accentHex: "#60A5FA",
    mockupType: "library",
    techStack: ["Python", "[TODO: Confirm DB / GUI if used]"],
    techStackHeading: "Technology Stack",
    problem:
      "Manual paper registers make searching book availability, tracking student records, and updating borrow/return entries slow and prone to errors.",
    solution:
      "Built a structured Python application centralizing book catalog entries and student record operations into predictable, searchable management flows.",
    contributionHeading: "Key Contributions",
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

export function getPersonalProjects(): Project[] {
  return personalProjects;
}
