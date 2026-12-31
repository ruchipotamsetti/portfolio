/**
 * Palette tints. Lavender is Ruchita's own color; each other tint marks one
 * kind of work and means the same thing everywhere on the page.
 */
export type Tone = "lav" | "peri" | "orc" | "gla" | "hon";

export const TONE_LABELS: Readonly<Record<Exclude<Tone, "lav">, string>> = {
  peri: "Backend and data",
  orc: "Frontend",
  gla: "AI and research",
  hon: "Full-stack and delivery",
};

export interface ExperienceEntry {
  /** Stable id, used to remember which rows are open. */
  readonly id: string;
  /** Short year label for the badge, for example "2026" or "2023–24". */
  readonly year: string;
  readonly tone: Tone;
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  /** One line shown on the closed row, carrying the strongest result. */
  readonly summary: string;
  /** One line of context about the team or product, shown when the row is open. */
  readonly context?: string;
  readonly bullets: readonly string[];
  /** Tools used in the role, shown when the row is open. */
  readonly stack: string;
}

export interface ProjectSummary {
  readonly title: string;
  readonly tone: Tone;
  /** The kind of work this shows, in plain words (for example "Backend and data"). */
  readonly area: string;
  /** Optional status line, for example "In progress". */
  readonly status?: string;
  readonly description: string;
  /** Specific results or decisions, each one checkable in the code or the evidence. */
  readonly highlights: readonly string[];
  readonly tools: readonly string[];
  readonly image?: string;
  /** Short demo video, played muted on a loop instead of an image. */
  /** Demo video. Shown pinned to the top-left corner unless `centered` is set. */
  readonly video?: { readonly src: string; readonly poster: string; readonly centered?: boolean };
  /** Character doodle shown instead of a screenshot when there's nothing to show. */
  readonly doodle?: string;
  readonly github?: string;
  readonly live?: string;
  /** Label for the live link's main button, when there's no write-up (for example "Try it live"). */
  readonly liveLabel?: string;
  /** Chrome Web Store page, for browser extensions. */
  readonly store?: string;
  /** Slug of the write-up at /projects/[slug], if there is one. */
  readonly writeup?: string;
}

export interface OtherWorkItem {
  readonly title: string;
  readonly tone: Tone;
  readonly note: string;
  readonly tools: readonly string[];
  readonly github?: string;
  readonly live?: string;
}

export interface WorkHabit {
  readonly title: string;
  readonly body: string;
  readonly doodle: string;
  readonly tone: Tone;
}

export interface EducationEntry {
  readonly tone: Tone;
  readonly degree: string;
  readonly school: string;
  readonly period: string;
  readonly detail: string;
}

export interface SkillCategory {
  readonly label: string;
  readonly tone: Tone;
  readonly items: readonly string[];
}

export interface HeroContent {
  readonly name: string;
  readonly role: string;
  readonly intro: string;
  readonly credentials: readonly string[];
  readonly availability: string;
  readonly resume: string;
  readonly socials: readonly SocialLink[];
}

export interface SocialLink {
  readonly href: string;
  readonly label: string;
}

export interface ContactDetails {
  readonly emailObfuscated: string;
  readonly emailRaw: string;
}

/**
 * Hero section copy and metadata.
 */
export const heroContent: HeroContent = {
  name: "Ruchita Potamsetti",
  role: "Software Engineer",
  intro: "I build full-stack products, backend services and AI-powered tools, and I test them properly.",
  credentials: [
    "M.S. in Computer Science, University of Florida (3.88 GPA)",
    "Software Engineer at Intersect Healthcare Systems",
    "1.5 years building Pearson Test Prep at Ness Digital Engineering",
  ],
  availability: "Open to full-time software engineering roles",
  resume: "/Ruchita_Potamsetti_Resume.pdf",
  socials: [
    { href: "https://github.com/ruchipotamsetti", label: "GitHub" },
    { href: "https://www.linkedin.com/in/ruchita-potamsetti/", label: "LinkedIn" },
    { href: "mailto:ruchita.potamsetti@outlook.com", label: "Email" },
  ],
};

/**
 * Professional experience, most recent first.
 */
export const experienceEntries: ExperienceEntry[] = [
  {
    id: "intersect",
    year: "2026",
    tone: "peri",
    summary: "FHIR R6 API for remote patient monitoring, with 176 tests",
    stack: "Python, FastAPI, MongoDB, pytest, Docker, Postman, HL7 FHIR",
    role: "Software Engineer",
    organization: "Intersect Healthcare Systems Inc.",
    period: "July 2026 to present",
    context: "A remote patient monitoring platform: patients get a tablet and a pulse oximeter at home.",
    bullets: [
      "Built a FHIR R6 DeviceAssociation API (FastAPI, MongoDB) that links remote-monitoring devices to patients so readings are attributed correctly, with 4 endpoints, all 8 standard search parameters, and role-based access.",
      "Built the repository's first test suite: 176 pytest cases across authorization, CRUD, search and validation, which caught all 6 bugs injected in a mutation check.",
      "Enforced role-based access across 7 platform roles, with 18 negative test cases confirming that each denied role gets a 403.",
      "Went over the requirements with the tech lead in 2 rounds before coding, which resolved a FHIR version mismatch and an unusable DELETE endpoint in the task brief.",
    ],
  },
  {
    id: "uf-intern",
    year: "2026",
    tone: "gla",
    summary: "Mass spectrometry tools: region selection in under 0.7 s",
    stack: "Python, Dash, Plotly, Tesseract OCR, PyInstaller",
    role: "Software Engineer Intern",
    organization: "University of Florida, Sun Lab",
    period: "January 2026 to April 2026",
    context: "Research tooling for mass spectrometry imaging.",
    bullets: [
      "Built a lasso-based region selection tool (Dash, Plotly) so researchers can outline tissue regions in mass spectrometry images instead of drawing them by hand in vendor software. It responds in under 0.7 s (p50) on 36K-point images.",
      "Built a desktop monitor for the lab's 3 Bruker mass spectrometers that reads remaining run time from screen captures with Tesseract OCR and alerts researchers on Slack and Monday.com when runs are nearly done.",
      "Packaged the monitor as a standalone Windows executable with PyInstaller and wrote its setup guide.",
    ],
  },
  {
    id: "uf-gsa",
    year: "2025",
    tone: "gla",
    summary: "Moved an LLM research pipeline to GPT-4o",
    stack: "Python, LangChain, GPT-4o, Ollama",
    role: "Graduate Student Assistant",
    organization: "University of Florida, Sun Lab",
    period: "July 2025 to December 2025",
    context: "A multi-agent LLM pipeline that writes and runs analysis code for research data. A teammate designed the architecture; this was my part.",
    bullets: [
      "Migrated the pipeline from a local Llama 3 model (Ollama) to GPT-4o through LangChain.",
      "Fixed code-generation failures by switching the code agent from JSON-wrapped output to fenced code blocks.",
      "Gave the code agent the task, a description of the dataset and the code from earlier steps as context, so each step builds on the last.",
    ],
  },
  {
    id: "ness",
    year: "2023–24",
    tone: "orc",
    summary: "Rebuilt Pearson Test Prep in Next.js and React",
    stack: "JavaScript, Next.js 13, React 18, Material UI",
    role: "Software Engineer",
    organization: "Ness Digital Engineering",
    period: "February 2023 to July 2024",
    context: "Pearson Test Prep, an exam practice platform for IT certification, nursing and health professions exams.",
    bullets: [
      "Rebuilt Pearson Test Prep from Angular in Next.js 13, React 18 and Material UI, working in Agile sprints.",
      "Owned the Grade Exam results screen end to end: score chart, filters, and objective and question review tables, so test takers can track performance by topic and review missed questions.",
      "Resolved about 45 tracked defects before release by debugging score calculation, answer saving and display issues.",
      "Replaced page-reload navigation with an event-driven publish/subscribe pattern, and consolidated a dozen separate settings variables into one object loaded from each user's saved settings.",
    ],
  },
];

/**
 * Featured projects, one per kind of work.
 */
export const projectsData: ProjectSummary[] = [
  {
    title: "StreamRank",
    tone: "peri",
    area: "Backend and data",
    description:
      "A real-time movie recommendation engine: clicks stream through Kafka into Redis, and collaborative filtering picks what to show next.",
    highlights: [
      "Cached recommendations in about 0.2 ms (p50)",
      "Peak memory at 10,000 users cut from 839 MB to 79 MB",
    ],
    tools: ["Python", "Apache Kafka", "Redis", "scikit-learn", "Docker"],
    video: { src: "/projects/streamrank-demo.mp4", poster: "/projects/streamrank-demo-poster.webp" },
    github: "https://github.com/ruchipotamsetti/StreamRank",
    writeup: "streamrank",
  },
  {
    title: "JobYoink",
    tone: "orc",
    area: "Frontend and product",
    description:
      "A Chrome extension that copies a job posting's details and description in one click, ready to paste into Claude or ChatGPT.",
    highlights: [
      "Published on the Chrome Web Store",
      "Works on six job sites that each hide details in a different place",
      "Plain JavaScript, no servers, no network requests",
    ],
    tools: ["JavaScript", "Chrome Extension", "Manifest V3"],
    image: "/jobyoink.webp",
    github: "https://github.com/ruchipotamsetti/jobyoink",
    store: "https://chromewebstore.google.com/detail/ikdnfoolhpimkopiblhmphjgkihimllp",
    writeup: "jobyoink",
  },
  {
    title: "Multi-Tool Research Agent",
    tone: "gla",
    area: "AI and research",
    description:
      "Upload a research paper and get back a short digest: its field, a summary, keywords, related work and ideas for follow-up research.",
    highlights: [
      "Llama 3.3 70B through Groq classifies the paper, summarizes it and suggests next steps",
      "spaCy pulls out keywords and named entities",
    ],
    tools: ["Python", "Groq", "Llama 3.3", "spaCy", "Streamlit"],
    image: "/multi-tool-ra.png",
    github: "https://github.com/ruchipotamsetti/multi-tool-ra",
    live: "https://multi-tool-ra.streamlit.app/",
    liveLabel: "Try it live",
  },
  {
    title: "Year End Notes",
    tone: "hon",
    area: "Full-stack",
    description:
      "Make a jar, share the link, and friends and family leave you notes with doodles and stickers. The jar stays sealed until midnight on New Year's, in your own time zone.",
    highlights: [
      "14 jars and 31 notes since it went live on December 26",
      "Built with Claude from my idea. I set the art direction and tested it hands-on.",
    ],
    tools: ["Next.js", "Supabase", "Google sign-in", "Vercel"],
    video: {
      src: "/projects/yearendnotes-demo.mp4",
      poster: "/projects/yearendnotes-demo-poster.webp",
      centered: true,
    },
    live: "https://yearendnotes.vercel.app/",
    liveLabel: "Visit the site",
  },
];

/**
 * Smaller and earlier projects, listed compactly under the featured work.
 */
export const otherWork: OtherWorkItem[] = [
  {
    title: "Bean Journal",
    tone: "hon",
    note: "A coffee journal with a recipe matcher that suggests drinks you can make with what you already own. In progress.",
    tools: ["Next.js", "TypeScript", "Supabase Auth", "PostgreSQL", "Prisma"],
    github: "https://github.com/ruchipotamsetti/bean-journal",
    live: "https://my-bean-journal.vercel.app/",
  },
  {
    title: "MediConnect",
    tone: "orc",
    note: "Hackathon project: an AI triage assistant for patients. I built the voice input.",
    tools: ["React", "Gemini API", "Speech Recognition"],
    github: "https://github.com/ruchipotamsetti/MediConnect",
    live: "https://gator-quad.vercel.app/",
  },
  {
    title: "TeleVitality Connect",
    tone: "peri",
    note: "Telemedicine platform, built in a team of 4. I built the Go REST APIs for doctor accounts and wrote 49 unit tests for them.",
    tools: ["Go", "React", "PostgreSQL", "JWT"],
    github: "https://github.com/ruchipotamsetti/TeleVitality_Connect",
  },
  {
    title: "Todo App",
    tone: "hon",
    note: "A todo app with a Go backend and a React frontend.",
    tools: ["Go", "React", "MongoDB", "TanStack Query"],
    github: "https://github.com/ruchipotamsetti/Todo",
  },
  {
    title: "Expensio",
    tone: "hon",
    note: "An expense tracker with running totals.",
    tools: ["C#", "ASP.NET MVC", "Entity Framework Core"],
    github: "https://github.com/ruchipotamsetti/Expensio",
  },
  {
    title: "This portfolio",
    tone: "lav",
    note: "The site you're on.",
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/ruchipotamsetti/portfolio",
  },
];

/**
 * How Ruchita works, each habit backed by something she actually did.
 */
export const workHabits: WorkHabit[] = [
  {
    title: "I ask before I build.",
    body: "At Intersect I went back to my tech lead twice before writing any code. That caught a FHIR version mismatch and a DELETE endpoint in the brief that couldn't have worked as written.",
    doodle: "/character/thinking_2.webp",
    tone: "peri",
  },
  {
    title: "I check it works, then try to break it.",
    body: "The DeviceAssociation API has 176 tests. To find out whether they were any good, I ran a mutation check: 6 bugs were injected on purpose, and the tests caught every one.",
    doodle: "/character/debugging.webp",
    tone: "orc",
  },
  {
    title: "I use AI tools, and check their work.",
    body: "I build with Claude Code and GitHub Copilot. When Claude Code suggested performance changes for StreamRank, I kept them only after 11 equivalence tests showed the recommendations hadn't changed and repeated benchmarks showed the speedup was real.",
    doodle: "/character/explaining_code.webp",
    tone: "gla",
  },
];

/**
 * Degrees and certifications.
 */
export const educationEntries: EducationEntry[] = [
  {
    tone: "lav",
    degree: "M.S. in Computer Science",
    school: "University of Florida",
    period: "2024 to 2026",
    detail: "GPA 3.88 / 4.0",
  },
  {
    tone: "hon",
    degree: "B.E. in Computer Engineering",
    school: "Savitribai Phule Pune University",
    period: "2018 to 2022",
    detail: "CGPA 9.35 / 10",
  },
];

export const certifications: readonly string[] = [
  "GitHub Copilot (GitHub, 2026)",
];

/**
 * Skills, limited to what the work above actually uses.
 */
export const skillCategories: SkillCategory[] = [
  { label: "Languages", tone: "lav", items: ["Python", "TypeScript", "JavaScript", "Go", "SQL"] },
  {
    label: "Backend and data",
    tone: "peri",
    items: ["FastAPI", "PostgreSQL", "MongoDB", "Redis", "Apache Kafka", "Prisma", "Supabase"],
  },
  { label: "Frontend", tone: "orc", items: ["React", "Next.js", "Tailwind CSS", "Material UI", "Dash and Plotly"] },
  {
    label: "AI",
    tone: "gla",
    items: ["LangChain", "OpenAI API", "Ollama", "scikit-learn", "Claude Code", "GitHub Copilot"],
  },
  { label: "Testing and delivery", tone: "hon", items: ["pytest", "GitHub Actions", "Docker", "Git"] },
];

/**
 * Preferred contact format with obfuscated email.
 */
export const contactDetails: ContactDetails = {
  emailObfuscated: "ruchita dot potamsetti at outlook dot com",
  emailRaw: "ruchita.potamsetti@outlook.com",
};
