import type {
  Achievement,
  Education,
  Experience,
  JourneyMilestone,
  SiteConfig,
  SocialLink,
} from "@/types";

/**
 * Verified internships & work experience from supplied details.
 * Exact dates and additional bullet points are intentionally marked editable — update when ready.
 */
export const experiences: Experience[] = [
  {
    id: "sharpsuite-indiacorporates",
    role: "Frontend Development Intern",
    company: "Sharpsuite Business Solutions LLP",
    projectLabel: "IndiaCorporates",
    location: "[TODO: City / Remote]",
    employmentType: "internship",
    startDate: "[TODO: Start Date]",
    endDate: "[TODO: End Date]",
    summary:
      "Contributed to the public-facing IndiaCorporates website, translating Figma designs into responsive web pages and implementing tool and service views.",
    responsibilities: [
      "Built responsive public-facing web pages aligned with provided Figma designs.",
      "Implemented structured frontend sections for IndiaCorporates tools and services.",
      "Focused on layout consistency, clean component structure, and cross-device responsiveness.",
    ],
    technologies: ["Frontend Web", "Responsive UI", "Figma Implementation"],
    companyUrl: null,
  },
  {
    id: "oasis-infobyte",
    role: "Web Developer Intern",
    company: "Oasis Infobyte",
    location: "[TODO: Location / Virtual]",
    employmentType: "internship",
    startDate: "[TODO: Start Date]",
    endDate: "[TODO: End Date]",
    summary:
      "Completed web development internship tasks strengthening core frontend engineering, responsive layouts, and UI implementation fundamentals.",
    responsibilities: [
      "Built interactive web pages focusing on HTML, CSS, JavaScript, and responsive layout patterns.",
      "[TODO: Add specific task names or highlights from your Oasis Infobyte resume entry.]",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    companyUrl: null,
  },
  {
    id: "codeclause",
    role: "Python Developer Intern",
    company: "CodeClause",
    location: "[TODO: Location / Virtual]",
    employmentType: "internship",
    startDate: "[TODO: Start Date]",
    endDate: "[TODO: End Date]",
    summary:
      "Applied Python programming fundamentals to internship development assignments focused on structured logic and practical problem solving.",
    responsibilities: [
      "Developed Python-based internship scripts and applications with clear modular structure.",
      "[TODO: Add specific project names or highlights from your CodeClause resume entry.]",
    ],
    technologies: ["Python"],
    companyUrl: null,
  },
];

/**
 * Verified academic background. Update exact years and optional highlights as needed.
 */
export const education: Education[] = [
  {
    id: "mca-sterling",
    institution: "NCRD's Sterling Institute of Management Studies",
    degree: "Master of Computer Applications (MCA)",
    fieldOfStudy: "Computer Applications",
    location: "[TODO: Navi Mumbai / City]",
    startDate: "[TODO: Start Year]",
    endDate: "[TODO: End Year]",
    highlights: [
      "Advancing full-stack application development, software engineering, and modern database systems.",
      "[TODO: Add CGPA, coursework, or committees if you wish to display them.]",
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

/**
 * Verified achievements & recognitions from supplied resume highlights.
 */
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

/**
 * Combined narrative timeline rendered in the About section.
 * Dates marked editable until exact timelines are supplied.
 */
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
    id: "journey-codeclause",
    kind: "experience",
    dateLabel: "Internship",
    title: "Python Developer Intern",
    organization: "CodeClause",
    description:
      "Strengthened Python programming and application logic through structured internship tasks.",
  },
  {
    id: "journey-oasis",
    kind: "experience",
    dateLabel: "Internship",
    title: "Web Developer Intern",
    organization: "Oasis Infobyte",
    description:
      "Developed responsive frontend pages and practiced interactive UI implementation.",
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
    id: "journey-indiacorporates",
    kind: "experience",
    dateLabel: "Industry Project",
    title: "Frontend Development — IndiaCorporates",
    organization: "Sharpsuite Business Solutions LLP",
    description:
      "Translated Figma designs into responsive public web pages, tools, and services sections.",
  },
];

/**
 * Editable social & contact links.
 * Leave href as null until verified URLs / email address are provided.
 */
export const socialLinks: SocialLink[] = [
  {
    id: "email",
    label: "Email",
    handle: "[Add email in src/data/experience.ts]",
    platform: "email",
    href: null,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "[Add LinkedIn URL]",
    platform: "linkedin",
    href: null,
  },
  {
    id: "github",
    label: "GitHub",
    handle: "[Add GitHub URL]",
    platform: "github",
    href: null,
  },
];

export const siteConfig: SiteConfig = {
  name: "Lathika Kotian",
  shortName: "LK",
  profession: "Frontend & Full Stack Developer",
  title: "Lathika Kotian — Frontend & Full Stack Developer",
  description:
    "Creative developer portfolio of Lathika Kotian — Frontend & Full Stack Developer crafting interactive web experiences, scalable applications, and clean interfaces.",
  targetRoles: ["Frontend Developer", "Full Stack Developer"],
  // Place your PDF in public/resume/lathika-kotian-resume.pdf and update this to "/resume/lathika-kotian-resume.pdf"
  resumePath: null,
  // Set true only when you want a live availability badge displayed in the Hero
  availabilityConfirmed: false,
  availabilityLabel: null,
  socialLinks,
};
