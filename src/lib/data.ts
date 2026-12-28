/**
 * Single source of truth. Every string here comes from the résumé
 * (Jeffer_Piccaso_Resume.pdf) or from the links supplied with it.
 * Components only read from this file.
 */

export const PROFILE = {
  name: "Jeffer Piccaso",
  firstName: "Jeffer",
  initials: "JP",
  role: "Software Engineer",
  headline: "Software Engineer | Full-Stack Development | AI & Automation",
  focus: "Full-Stack Development · AI & Automation",
  email: "jefferpiccaso@gmail.com",
  phone: "8925668543",
  phoneHref: "tel:8925668543",
  summary:
    "Software Engineer with full-stack experience across Flutter, Node.js, Python, and REST APIs. Contributed to a live cross-platform insurance brokerage app (iOS, Android, web) and built an AI-assisted pipeline using the Gemini API that turns unstructured Excel data into customers, leads, and scheduled call dispositions. Background in applied machine learning and robotics. MCA graduate with a B.Sc. in Mathematics.",
  quote: "Flutter, Node.js, Python and REST APIs: one stack from interface to backend.",
  github: "https://github.com/jefferpiccaso",
  linkedin: "https://www.linkedin.com/in/jefferpiccaso",
  resume: "/Jeffer_Piccaso_Resume.pdf",
  // Placeholder illustration. Replace with your own photo (see README).
  portrait: "/portrait-placeholder.svg",
} as const;

export const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "certifications", label: "Certifications" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

/** Section numbers + tag labels, in page order. */
export const SECTION_TAGS: Record<string, string> = {
  about: "01 — About",
  skills: "02 — Skills",
  work: "03 — Selected work",
  certifications: "04 — Certifications",
  experience: "05 — Experience",
  contact: "06 — Contact",
};

/* ------------------------------------------------------------------ skills */

export type Family = "Languages" | "Frameworks & Platforms" | "Databases & Tools" | "Others";

export const SKILL_GROUPS: { family: Family; items: string[] }[] = [
  { family: "Languages", items: ["Java", "Python", "C++", "SQL", "PHP", "HTML", "Dart"] },
  {
    family: "Frameworks & Platforms",
    items: ["Flutter", "Node.js", "TensorFlow", "Moodle", "OpenCart"],
  },
  {
    family: "Databases & Tools",
    items: ["MySQL", "PostgreSQL", "GitHub", "Postman", "Figma", "XAMPP", "Orange"],
  },
  {
    family: "Others",
    items: [
      "Generative AI automation",
      "AI-assisted development",
      "Machine Learning",
      "IoT/Arduino",
    ],
  },
];

/** Two-letter element symbols (unique). */
const SYMBOLS: Record<string, string> = {
  Java: "Ja",
  Python: "Py",
  "C++": "C+",
  SQL: "Sq",
  PHP: "Ph",
  HTML: "Ht",
  Dart: "Da",
  Flutter: "Fl",
  "Node.js": "No",
  TensorFlow: "Tf",
  Moodle: "Mo",
  OpenCart: "Oc",
  MySQL: "My",
  PostgreSQL: "Pg",
  GitHub: "Gh",
  Postman: "Pm",
  Figma: "Fi",
  XAMPP: "Xa",
  Orange: "Or",
  "Generative AI automation": "Ga",
  "AI-assisted development": "Ai",
  "Machine Learning": "Ml",
  "IoT/Arduino": "Io",
};

/** Extra detail that appears in the résumé next to a skill. */
const SKILL_NOTES: Record<string, string> = {
  "AI-assisted development": "Cursor, Antigravity",
};

export type Skill = {
  n: number;
  name: string;
  symbol: string;
  family: Family;
  note?: string;
};

export const SKILLS: Skill[] = SKILL_GROUPS.flatMap((g) => g.items.map((name) => ({ name, family: g.family })))
  .map((s, i) => ({
    n: i + 1,
    name: s.name,
    symbol: SYMBOLS[s.name] ?? s.name.slice(0, 2),
    family: s.family,
    note: SKILL_NOTES[s.name],
  }));

/** Skill name -> tech strings used on projects (for "used in" lookups). */
export const SKILL_ALIASES: Record<string, string[]> = {
  "Generative AI automation": ["Google Gemini API"],
  "IoT/Arduino": ["IoT"],
  "Machine Learning": ["Random Forest", "CNN"],
};

/* ---------------------------------------------------------------- projects */

export type UiVariant = "app" | "pipeline" | "data" | "voice";

export type Project = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  description: string;
  features: string[];
  tech: string[];
  ui: UiVariant;
  uiLabels: string[];
};

export const PROJECTS: Project[] = [
  {
    id: "insurance-app",
    index: "01",
    title: "Insurance Brokerage App",
    kicker: "Ideassion Technology Solutions",
    description:
      "A live cross-platform insurance brokerage app (iOS, Android, web). Built Flutter interfaces for eight business workflows and integrated them with backend REST APIs, with API-driven CRUD, input validation and error handling.",
    features: [
      "Customer",
      "Lead",
      "Policy",
      "Renewal",
      "Quotation",
      "Dashboard",
      "Call disposition",
      "Recording",
    ],
    tech: ["Flutter", "Dart", "Riverpod", "REST APIs"],
    ui: "app",
    uiLabels: ["Customers", "Leads", "Policies", "Renewals"],
  },
  {
    id: "gemini-pipeline",
    index: "02",
    title: "AI Data Automation Pipeline",
    kicker: "Ideassion Technology Solutions",
    description:
      "A Python pipeline that processes unstructured Excel data and uses the Google Gemini API to extract and structure business information, then submits customer and lead records and schedules call dispositions through application APIs, cutting manual work.",
    features: [
      "Unstructured Excel input",
      "Gemini extraction",
      "Customer and lead records",
      "Call disposition scheduling",
      "Failure reports for failed records",
    ],
    tech: ["Python", "Google Gemini API", "REST APIs"],
    ui: "pipeline",
    uiLabels: ["Excel data", "Gemini API", "Customers & leads", "Failure report"],
  },
  {
    id: "collabon",
    index: "03",
    title: "CollabOn Partner Module",
    kicker: "Quart Ciphers IT & Consulting Services LLP",
    description:
      "Co-developed the CollabOn Partner Module as a Flutter application developer intern, with UI designed in Figma and team version control on GitHub.",
    features: [
      "Job posting",
      "Event management",
      "Application management",
      "Community posts",
      "Analytics",
    ],
    tech: ["Flutter", "Node.js", "PostgreSQL", "Figma", "GitHub"],
    ui: "app",
    uiLabels: ["Jobs", "Events", "Applications", "Posts"],
  },
  {
    id: "blosmia",
    index: "04",
    title: "Blosmia",
    kicker: "Personal project",
    description:
      "Classified white blood cells from image features to support automated diagnostics.",
    features: ["Image-feature classification", "Random Forest model", "Diagnostics support"],
    tech: ["Python", "Random Forest"],
    ui: "data",
    uiLabels: ["Cell features", "Classification"],
  },
  {
    id: "space-analytics",
    index: "05",
    title: "Space Mission Data Analytics",
    kicker: "Personal project",
    description:
      "End-to-end data analysis of space mission data, from cleaning through to predictive modeling and model evaluation.",
    features: [
      "Data cleaning",
      "Exploratory data analysis",
      "Visualization",
      "Predictive modeling",
      "Model evaluation",
    ],
    tech: ["Python", "Orange"],
    ui: "data",
    uiLabels: ["Mission data", "Model"],
  },
  {
    id: "voice-commands",
    index: "06",
    title: "Voice-Command Recognition",
    kicker: "Kolozen Tech World (OPC) Pvt. Ltd.",
    description:
      "A real-time voice-command recognition prototype for a home-automation use case, built in Python with a CNN and TensorFlow.",
    features: [
      "Microphone capture with PyAudio",
      "CNN command recognition",
      "Commands converted to text",
      "Feeds downstream automation",
    ],
    tech: ["Python", "TensorFlow", "CNN", "PyAudio"],
    ui: "voice",
    uiLabels: ["Microphone", "CNN", "Text command"],
  },
  {
    id: "rover",
    index: "07",
    title: "Fire-Station Rover & RFID",
    kicker: "MCC-MRF Innovation Park",
    description:
      "Led a team of five building a robotic rover concept for fire stations, with a Flutter app to control it. Also built an RFID prototype connected to cloud storage through IoT for data analytics.",
    features: ["Team of five", "Flutter control app", "RFID prototype", "IoT cloud storage"],
    tech: ["Flutter", "IoT"],
    ui: "app",
    uiLabels: ["Drive", "Camera", "Status", "Data"],
  },
];

export function projectsUsing(skill: string): Project[] {
  const needles = [skill, ...(SKILL_ALIASES[skill] ?? [])].map((s) => s.toLowerCase());
  return PROJECTS.filter((p) => p.tech.some((t) => needles.includes(t.toLowerCase())));
}

/* ---------------------------------------------------------- certifications */

export const CERTIFICATIONS = [
  { title: "Machine Learning Developer", issuer: "Kolozen Tech World (OPC) Pvt. Ltd.", year: "2025" },
  {
    title: "Flutter Application Developer",
    issuer: "Quart Ciphers IT & Consulting Services LLP",
    year: "2025",
  },
  { title: "Career Essentials in Generative AI", issuer: "Microsoft & LinkedIn", year: "2024" },
  { title: "Robotics and IoT", issuer: "MCC-MRF Innovation Park", year: "2024" },
];

/* ---------------------------------------------------- experience + education */

export type TimelineEntry = {
  id: string;
  kind: "education" | "experience";
  when: string;
  title: string;
  place: string;
  points: string[];
};

/** Oldest first, so the path reads as a story. */
export const TIMELINE: TimelineEntry[] = [
  {
    id: "bsc",
    kind: "education",
    when: "May 2023",
    title: "B.Sc. Mathematics",
    place: "Loyola College",
    points: ["Graduated with 81.9%."],
  },
  {
    id: "robotics",
    kind: "experience",
    when: "May 2024 – Jun 2024",
    title: "Robotics Intern",
    place: "MCC-MRF Innovation Park",
    points: [
      "Led a team of five building a robotic rover concept for fire stations, with a Flutter app to control it.",
      "Built an RFID prototype connected to cloud storage through IoT for data analytics.",
    ],
  },
  {
    id: "flutter-intern",
    kind: "experience",
    when: "Dec 2024 – Apr 2025",
    title: "Flutter Application Developer Intern",
    place: "Quart Ciphers IT & Consulting Services LLP",
    points: [
      "Co-developed the CollabOn Partner Module (Flutter, Node.js, PostgreSQL): job posting, event management, application management, community posts, and analytics.",
      "Used Figma for UI design and GitHub for team version control.",
    ],
  },
  {
    id: "mca",
    kind: "education",
    when: "Apr 2025",
    title: "Master of Computer Applications",
    place: "Madras Christian College",
    points: ["Graduated with 80%."],
  },
  {
    id: "ml-intern",
    kind: "experience",
    when: "Apr 2025 – Jul 2025",
    title: "Machine Learning Developer Intern",
    place: "Kolozen Tech World (OPC) Pvt. Ltd.",
    points: [
      "Built a real-time voice-command recognition prototype in Python using CNN and TensorFlow for a home-automation use case.",
      "Captured microphone input with PyAudio and converted recognized commands to text for downstream automation.",
    ],
  },
  {
    id: "trainee",
    kind: "experience",
    when: "Aug 2025 – Nov 2025",
    title: "Digital Transformation Trainee",
    place: "Ideassion Technology Solutions",
    points: [
      "Built Flutter mobile features for an existing web application and worked on resolving compatibility issues between web-specific packages and mobile platforms.",
      "Transitioned to a full-time Digital Transformation Engineer role.",
    ],
  },
  {
    id: "engineer",
    kind: "experience",
    when: "Nov 2025 – Oct 2026",
    title: "Digital Transformation Engineer",
    place: "Ideassion Technology Solutions",
    points: [
      "Built Flutter interfaces (Dart, Riverpod) for eight business workflows and integrated them with backend REST APIs, so the application runs across iOS, Android, and web.",
      "Built a Python automation pipeline using the Google Gemini API to turn unstructured Excel data into customer and lead records and scheduled call dispositions, with failure reports for review.",
      "Customized Moodle for 3 client sites, including a custom plugin; contributed to an OpenCart multi-vendor project as part of a team.",
      "Supported testing and deployment with Git, Postman, Figma, XAMPP, Composer, and MySQL.",
    ],
  },
];
