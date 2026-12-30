import type {
  Achievement,
  Education,
  Experience,
  JourneyMilestone,
  SiteConfig,
  SocialLink,
} from "@/types";

/**
 * Single employer: SharpSuite Business Solutions LLP.
 * Two chronological roles nested under the SAME company (never separate employers).
 * Project details live exclusively in src/data/professional-projects.ts (single source of truth).
 */
export const experiences: Experience[] = [
  {
    id: "sharpsuite-business-solutions",
    company: "SharpSuite Business Solutions LLP",
    location: "[TODO: City / Remote]",
    progressionLabel: "Frontend Developer Intern → Software Developer",
    summary:
      "My sole employer, where I progressed from a 6-month Frontend Developer Internship working on IndiaCorporates to my current role as Software Developer working on Invocreto.",
    roles: [
      {
        id: "sharpsuite-software-developer",
        designation: "Software Developer",
        statusLabel: "Current Role · Currently Employed",
        isCurrent: true,
        employmentType: "Currently employed",
        projectSlug: "invocreto",
        summary:
          "Built UIs from scratch from Figma, developed Angular frontend interfaces, integrated backend APIs, and worked with Express.js and RabbitMQ in a microservices-based architecture.",
      },
      {
        id: "sharpsuite-frontend-intern",
        designation: "Frontend Developer Intern",
        statusLabel: "Previous Role",
        isCurrent: false,
        employmentType: "Internship",
        duration: "6 months",
        projectSlug: "indiacorporates",
        summary:
          "Designed website UI layouts from scratch in Figma, built responsive Home, About, Services, and Tools pages, and contributed to SEO and frontend performance improvements.",
      },
    ],
    companyUrl: null,
  },
];

export const education: Education[] = [
  {
    id: "mca-sterling",
    institution: "NCRD's Sterling Institute of Management Studies",
    degree: "Master of Computer Applications (MCA)",
    fieldOfStudy: "Computer Applications",
    location: "[TODO: City]",
    startDate: "[TODO: Start Year]",
    endDate: "[TODO: End Year]",
    highlights: [
      "CGPA: 8.92 — Advancing full-stack application development, software engineering, and modern database systems.",
      "[TODO: Add coursework or committees if you wish to display them.]",
    ],
    institutionUrl: null,
  },
  {
    id: "bsc-cs",
    institution: "[TODO: Undergraduate College Name]",
    degree: "Bachelor of Science (BSc)",
    fieldOfStudy: "Computer Science",
    location: "[TODO: City]",
    startDate: "[TODO: Start Year]",
    endDate: "[TODO: End Year]",
    highlights: [
      "Built strong foundations in programming, databases, web technologies, and computer science principles.",
      "[TODO: Add graduation year, honors, or key academic projects if desired.]",
    ],
    institutionUrl: null,
  },
];

export const achievements: Achievement[] = [
  {
    id: "best-student-2024",
    title: "Best Student Award",
    subtitle: "Top 3 Runner Up",
    year: "2024",
    category: "award",
    description:
      "Recognized among the Top 3 Runners Up for overall academic commitment, consistency, and student contributions.",
  },
  {
    id: "acp-research-2024",
    title: "Research Paper Presentation",
    subtitle: "3rd Position — ACP 2024",
    year: "2024",
    category: "research",
    description:
      "Secured 3rd position presenting a technical research paper at ACP 2024.",
  },
  {
    id: "sih-2024",
    title: "Smart India Hackathon",
    subtitle: "Participant",
    year: "2024",
    category: "hackathon",
    description:
      "Participated in Smart India Hackathon 2024, collaborating on problem framing and solution development under hackathon constraints.",
  },
];

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: "journey-bsc",
    kind: "education",
    dateLabel: "Foundation",
    title: "BSc in Computer Science",
    organization: "[TODO: College Name]",
    description:
      "Established core foundations in programming, web development, data structures, and relational databases.",
  },
  {
    id: "journey-achievements-2024",
    kind: "achievement",
    dateLabel: "2024",
    title: "Best Student Award, ACP Paper & SIH 2024",
    organization: "Academic & National Stage",
    description:
      "Top 3 Runner Up for Best Student Award, 3rd Position in Research Paper Presentation (ACP 2024), and Smart India Hackathon 2024 participation.",
  },
  {
    id: "journey-mca",
    kind: "education",
    dateLabel: "Postgraduate",
    title: "Master of Computer Applications (MCA)",
    organization: "NCRD's Sterling Institute of Management Studies",
    description:
      "Deepening full-stack engineering, modern web architecture, backend APIs, and database design.",
  },
  {
    id: "journey-sharpsuite-intern",
    kind: "experience",
    dateLabel: "Internship · 6 mo",
    title: "Frontend Developer Intern — IndiaCorporates",
    organization: "SharpSuite Business Solutions LLP",
    description:
      "Created Figma UI designs from scratch, built responsive Home, About, Services, and Tools pages, and contributed to SEO and performance.",
  },
  {
    id: "journey-sharpsuite-dev",
    kind: "experience",
    dateLabel: "Current Role",
    title: "Software Developer — Invocreto",
    organization: "SharpSuite Business Solutions LLP",
    description:
      "Currently building and improving interfaces from Figma, integrating APIs, and working alongside a microservices-based backend architecture.",
  },
];

export const socialLinks: SocialLink[] = [
  {
    id: "email",
    label: "Email",
    handle: "lathikakotian34@gmail.com",
    platform: "email",
    href: "mailto:lathikakotian34@gmail.com",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "linkedin.com/in/lathika-kotian",
    platform: "linkedin",
    href: 'https://www.linkedin.com/in/lathika-kotian-1aa641223/',
  },
  {
    id: "github",
    label: "GitHub",
    handle: "github.com/lathika09",
    platform: "github",
    href: 'https://github.com/lathika09',
  },
];

export const siteConfig: SiteConfig = {
  name: "Lathika Kotian",
  shortName: "LK",
  profession: "Full Stack Development · Microservices Architecture",
  title: "Lathika Kotian — Software Developer",
  description:
    "I'm a Software Developer focused on building modern, responsive, and user-friendly web applications. Working with Angular, Next.js, Express.js, RabbitMQ, PostgreSQL, and microservices-based architectures.",
  targetRoles: [
    "Software Developer",
    "Frontend Developer",
    "Full Stack Developer",
  ],
  resumePath: null,
  availabilityConfirmed: false,
  availabilityLabel: null,
  socialLinks,
};
