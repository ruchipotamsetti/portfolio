export interface ExperienceEntry {
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  /** One line of context about the team or product, shown under the title. */
  readonly context?: string;
  readonly bullets: readonly string[];
}

export interface ProjectSummary {
  readonly title: string;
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
  readonly video?: { readonly src: string; readonly poster: string };
  /** Character doodle shown instead of a screenshot when there's nothing to show. */
  readonly doodle?: string;
  readonly github?: string;
  readonly live?: string;
  /** Slug of the write-up at /projects/[slug], if there is one. */
  readonly writeup?: string;
}

export interface OtherWorkItem {
  readonly title: string;
  readonly note: string;
  readonly tools: readonly string[];
  readonly github?: string;
  readonly live?: string;
}

export interface WorkHabit {
  readonly title: string;
  readonly body: string;
  readonly doodle: string;
}

export interface EducationEntry {
  readonly degree: string;
  readonly school: string;
  readonly period: string;
  readonly detail: string;
}

export interface SkillCategory {
  readonly label: string;
  readonly items: readonly SkillItem[];
}

export interface SkillItem {
  /** Key used to look up the react-icons component in the icon map. */
  readonly icon: string;
  readonly title: string;
}

export interface HeroContent {
  readonly name: string;
  readonly role: string;
  readonly intro: string;
  readonly credentials: readonly string[];
  readonly availability: string;
  readonly characters: readonly string[];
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
  characters: [
    "/character/coding.webp",
    "/character/debugging.webp",
    "/character/deploying.webp",
    "/character/drinking_coffee.webp",
    "/character/excited.webp",
    "/character/excited_about_new_feature.webp",
    "/character/explaining_code.webp",
    "/character/in_the_zone.webp",
    "/character/new_idea.webp",
    "/character/thinking_2.webp",
    "/character/video_call.webp",
    "/character/waving.webp",
    "/character/working_on_whiteboard.webp",
  ],
  resume: "/Ruchita_Potamsetti_Resume.pdf",
  socials: [
    { href: "https://github.com/ruchipotamsetti", label: "GitHub" },
    { href: "https://www.linkedin.com/in/ruchita-potamsetti/", label: "LinkedIn" },
    { href: "mailto:ruchita.potamsetti@outlook.com", label: "Email" },
  ],
};

/**
 * Short personal intro shown at the top of the About section.
 */
export const aboutContent = {
  heading: "I like hard problems, clean solutions, and the occasional rabbit hole.",
  bio: "I'm the kind of engineer who gets genuinely curious about why something works, not just that it works. I like sitting at the edge of a problem long enough to understand it properly before jumping into solutions. I've worked across enough domains and tech stacks to know that the tools change, the thinking doesn't.",
} as const;

/**
 * Professional experience, most recent first.
 */
export const experienceEntries: ExperienceEntry[] = [
  {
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
 * Featured projects. Each one shows a different kind of work.
 */
export const projectsData: ProjectSummary[] = [
  {
    title: "StreamRank",
    area: "Backend and data",
    description:
      "A real-time movie recommendation engine. Click events stream through Kafka into Redis, and recommendations come from collaborative filtering with a cache in front.",
    highlights: [
      "Serves cached recommendations in about 0.2 ms (p50) through a cache-aside layer with a 60-second TTL.",
      "Cut peak memory at 10,000 users from 839 MB to 79 MB by computing similarity only for the user who asked.",
      "Raised Kafka-to-Redis throughput from 2,100–3,300 to about 4,800 events/s by batching writes into Redis pipelines.",
    ],
    tools: ["Python", "Apache Kafka", "Redis", "scikit-learn", "Docker"],
    video: { src: "/projects/streamrank-demo.mp4", poster: "/projects/streamrank-demo-poster.webp" },
    github: "https://github.com/ruchipotamsetti/StreamRank",
    writeup: "streamrank",
  },
  {
    title: "JobYoink",
    area: "Frontend and product",
    status: "In progress",
    description:
      "A Chrome extension that copies a job posting's description and key details in one click, ready to paste into Claude or ChatGPT. I built it because I was tired of doing this by hand for every application.",
    highlights: [
      "Reads title, company, location type, pay and job ID on Ashby, Greenhouse, Lever, Workable, Workday and Rippling, which each keep those details in a different place.",
      "Marks anything it had to guess from the description text, and says \"Not listed\" instead of making something up.",
      "Runs entirely in the browser: plain JavaScript, no frameworks, no servers, no network requests.",
    ],
    tools: ["JavaScript", "Chrome Extension", "Manifest V3", "HTML", "CSS"],
    image: "/jobyoink.webp",
    github: "https://github.com/ruchipotamsetti/jobyoink",
    writeup: "jobyoink",
  },
  {
    title: "DeviceAssociation API",
    area: "Backend and APIs",
    status: "Work project at Intersect, code is private",
    description:
      "An API built to the FHIR R6 specification that links remote-monitoring devices to patients, so every pulse oximeter reading is attributed to the right person.",
    highlights: [
      "4 endpoints, all 8 standard search parameters, and role-based access across 7 platform roles.",
      "176 pytest cases, including 18 that confirm each denied role gets a 403. A mutation check injected 6 bugs and the suite caught all of them.",
      "Built with Claude Code and verified with tests and Postman.",
    ],
    tools: ["Python", "FastAPI", "MongoDB", "pytest", "HL7 FHIR"],
    doodle: "/character/working_on_whiteboard.webp",
  },
  {
    title: "Bean Journal",
    area: "Full-stack",
    status: "In progress",
    description:
      "A coffee journal for logging what you've tried, with a recipe matcher that suggests drinks you can make with what you already own.",
    highlights: [
      "Scores recipes out of 100 on coffee type, brew method, and the equipment and ingredients a user owns, and shows the reasons behind each match.",
      "Every API route authenticates the request and scopes its queries to the signed-in user.",
      "A GitHub Actions workflow typechecks and builds the app on every push and pull request.",
    ],
    tools: ["Next.js", "TypeScript", "Supabase Auth", "PostgreSQL", "Prisma", "Tailwind CSS"],
    image: "/bean-journal.png",
    github: "https://github.com/ruchipotamsetti/bean-journal",
    live: "https://my-bean-journal.vercel.app/",
  },
];

/**
 * Smaller and earlier projects, listed compactly under the featured work.
 */
export const otherWork: OtherWorkItem[] = [
  {
    title: "MediConnect",
    note: "Hackathon project: an AI triage assistant that talks to patients and queues them for doctors. I built the voice input.",
    tools: ["React", "Gemini API", "Speech Recognition"],
    github: "https://github.com/ruchipotamsetti/MediConnect",
    live: "https://gator-quad.vercel.app/",
  },
  {
    title: "TeleVitality Connect",
    note: "Telemedicine platform, built in a team of 4. I built the Go REST APIs for doctor sign-up and login, role-based access, and password reset by emailed code, and wrote 49 unit tests for them.",
    tools: ["Go", "React", "PostgreSQL", "JWT"],
    github: "https://github.com/ruchipotamsetti/TeleVitality_Connect",
  },
  {
    title: "Multi-Tool Research Agent",
    note: "Upload a research paper and it extracts the text, classifies the field, summarizes the findings and suggests directions to explore.",
    tools: ["Python", "spaCy", "Groq", "Streamlit"],
    github: "https://github.com/ruchipotamsetti/multi-tool-ra",
    live: "https://multi-tool-ra.streamlit.app/",
  },
  {
    title: "Todo App",
    note: "A todo app with a Go backend and a React frontend.",
    tools: ["Go", "React", "MongoDB", "TanStack Query"],
    github: "https://github.com/ruchipotamsetti/Todo",
  },
  {
    title: "Expensio",
    note: "An expense tracker with running totals.",
    tools: ["C#", "ASP.NET MVC", "Entity Framework Core"],
    github: "https://github.com/ruchipotamsetti/Expensio",
  },
  {
    title: "This portfolio",
    note: "The site you're on.",
    tools: ["Next.js", "TypeScript", "GSAP", "Three.js"],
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
  },
  {
    title: "I check that it works, then I try to break it.",
    body: "The DeviceAssociation API has 176 tests. To find out whether they were any good, I ran a mutation check: 6 bugs were injected on purpose, and the tests caught every one.",
    doodle: "/character/debugging.webp",
  },
  {
    title: "I use AI tools, and I check their work.",
    body: "I build with Claude Code and GitHub Copilot. When Claude Code suggested performance changes for StreamRank, I kept them only after 11 equivalence tests showed the recommendations hadn't changed and repeated benchmarks showed the speedup was real.",
    doodle: "/character/explaining_code.webp",
  },
];

/**
 * Degrees and certifications.
 */
export const educationEntries: EducationEntry[] = [
  {
    degree: "M.S. in Computer Science",
    school: "University of Florida",
    period: "2024 to 2026",
    detail: "GPA 3.88 / 4.0",
  },
  {
    degree: "B.E. in Computer Engineering",
    school: "Savitribai Phule Pune University",
    period: "2018 to 2022",
    detail: "CGPA 9.35 / 10",
  },
];

export const certifications: readonly string[] = [
  "GitHub Copilot certification (GitHub, 2026)",
];

/**
 * Skills, limited to what the work above actually uses.
 */
export const skillCategories: SkillCategory[] = [
  {
    label: "Languages",
    items: [
      { icon: "python", title: "Python" },
      { icon: "typescript", title: "TypeScript" },
      { icon: "javascript", title: "JavaScript" },
      { icon: "go", title: "Go" },
      { icon: "sql", title: "SQL" },
    ],
  },
  {
    label: "Frontend",
    items: [
      { icon: "react", title: "React" },
      { icon: "nextjs", title: "Next.js" },
      { icon: "tailwind", title: "Tailwind CSS" },
      { icon: "mui", title: "Material UI" },
      { icon: "plotly", title: "Dash and Plotly" },
    ],
  },
  {
    label: "Backend and data",
    items: [
      { icon: "fastapi", title: "FastAPI" },
      { icon: "postgres", title: "PostgreSQL" },
      { icon: "mongodb", title: "MongoDB" },
      { icon: "redis", title: "Redis" },
      { icon: "kafka", title: "Apache Kafka" },
      { icon: "prisma", title: "Prisma" },
      { icon: "supabase", title: "Supabase" },
    ],
  },
  {
    label: "AI",
    items: [
      { icon: "langchain", title: "LangChain" },
      { icon: "openai", title: "OpenAI API" },
      { icon: "ollama", title: "Ollama" },
      { icon: "scikitlearn", title: "scikit-learn" },
      { icon: "claude", title: "Claude Code" },
      { icon: "copilot", title: "GitHub Copilot" },
    ],
  },
  {
    label: "Testing and delivery",
    items: [
      { icon: "pytest", title: "pytest" },
      { icon: "githubactions", title: "GitHub Actions" },
      { icon: "docker", title: "Docker" },
      { icon: "git", title: "Git" },
    ],
  },
];

/**
 * Preferred contact format with obfuscated email.
 */
export const contactDetails: ContactDetails = {
  emailObfuscated: "ruchita dot potamsetti at outlook dot com",
  emailRaw: "ruchita.potamsetti@outlook.com",
};
