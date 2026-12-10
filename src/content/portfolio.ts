export interface ExperienceEntry {
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  readonly bullets: readonly string[];
}

export interface ProjectSummary {
  readonly title: string;
  readonly description: string;
  readonly tools: readonly string[];
  readonly image?: string;
  readonly github?: string;
  readonly live?: string;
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
  readonly headline: string;
  // readonly subheading: string;
  readonly quote: string;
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
  headline: "Ruchita Potamsetti",
  quote: "I like hard problems, clean solutions, and the occasional rabbit hole.",
  // subheading: "Software Development Intern at the University of Florida",
  characters: [
    "/character/coding.png",
    "/character/debugging.png",
    "/character/deploying.png",
    "/character/drinking_coffee.png",
    "/character/excited.png",
    "/character/excited_about_new_feature.png",
    "/character/explaining_code.png",
    "/character/in_the_zone.png",
    "/character/new_idea.png",
    "/character/thinking_2.png",
    "/character/video_call.png",
    "/character/waving.png",
    "/character/working_on_whiteboard.png",
  ],
  resume: "/Ruchita_Potamsetti_Resume.pdf",
  socials: [
    { href: "https://github.com/ruchipotamsetti", label: "GitHub" },
    { href: "https://www.linkedin.com/in/ruchita-potamsetti/", label: "LinkedIn" },
    { href: "mailto:ruchita.potamsetti@outlook.com", label: "Email" },
  ],
};

/**
 * Professional experience timeline entries.
 */
export const experienceEntries: ExperienceEntry[] = [
  {
    role: "Software Engineer",
    organization: "Intersect Healthcare Systems Inc.",
    period: "July 2026 - Present",
    bullets: [
      "Built a FHIR R6 DeviceAssociation API (FastAPI, MongoDB) that links remote-monitoring devices to patients so readings are attributed correctly, with 4 endpoints, all 8 standard search parameters, and role-based access.",
      "Built the repository’s first test suite (176 cases), which caught all 6 bugs injected in a mutation check.",
    ],
  },
  {
    role: "Software Engineer Intern",
    organization: "SunLab, University of Florida College of Medicine",
    period: "January 2026 - April 2026",
    bullets: [
      "Designed and implemented an interactive ROI (Region of Interest) selection module in the SAMI pipeline using Dash, enabling researchers to focus downstream analysis (pathways, biomarkers) on targeted spatial regions instead of full datasets.",
      "Improved exploratory analysis efficiency by introducing lasso-based spatial selection with dual visualization modes: Cluster View and Molecule Heatmap View, allowing users to isolate specific clusters or molecular intensity patterns with minimal manual effort.",
    ],
  },
  {
    role: "Graduate Student Assistant",
    organization: "SunLab, University of Florida College of Medicine",
    period: "July 2025 - December 2025",
    bullets: [
      "SAMI Project: Prototyped a multi-agent LLM pipeline (Planner–Executor–Evaluator architecture) using GPT-4o and LangChain to autonomously generate, execute, and refine code for multi-step biological data analysis (normalization, clustering, integration, visualization).",
      "Automated MFA Project: Validated and adapted an external 13C metabolic flux analysis (MFA) algorithm to UF datasets, running large-scale computations on HiPerGator using SLURM scripts; optimized workflows for sensitivity analysis and experimental data visualization.",
      "Gained hands-on experience in agentic AI architectures, large-scale biological data processing, and high-performance computing (HPC) for biomedical applications.",
    ],
  },
  {
    role: "Software Engineer",
    organization: "Ness Digital Engineering Pvt.Ltd.",
    period: "February 2023 - August 2024",
    bullets: [
      "Worked in a scrum team to develop major components towards the migration of Pearson Test Prep, by learning new frameworks- Material UI, and Next.js.",
      "Modularized exam navigation and progress-tracking system, reducing codebase by 300 lines and enhancing code reuse by 20%.",
      "Conducted code reviews and resolved an average of 20 critical issues weekly, significantly improving product performance and ensuring timely delivery of stable software releases.",
      "Received 3 spot awards for demonstrating exceptional proficiency and collaboration with cross-functional teams.",
    ],
  },
  {
    role: "Web Development Intern",
    organization: "Kids Galaxy Pvt. Ltd.",
    period: "November 2020 - January 2021",
    bullets: [
      "Offered key insights into the conceptualization and design of the Learning Management System (LMS).",
      "Defined distinct components and their corresponding functionalities within the LMS architecture.",
      "Collaborated on integrating LMS front-end and back-end functionalities using the Django REST framework.",
    ],
  },
];

/**
 * Portfolio project summaries.
 */
export const projectsData: ProjectSummary[] = [
  {
    title: "StreamRank",
    description:
      "A real-time movie recommendation engine that streams user click events through Apache Kafka, ranks personalized suggestions using collaborative filtering, and serves results from a Redis cache. Features a live Streamlit UI with genre filtering and per-user watch analytics.",
    tools: ["Python", "Apache Kafka", "Redis", "scikit-learn", "Streamlit", "Docker"],
    image: "/streamrank_demo.gif",
    github: "https://github.com/ruchipotamsetti/StreamRank.git",
  },
  {
    title: "JobYoink (In Progress)",
    description:
      "A Chrome extension that copies a job posting's description and key details (title, company, location type, pay, job ID) in one click, ready to paste into Claude or ChatGPT. Tested on six career sites that each hide job details in a different place. Runs entirely in the browser with no network requests.",
    tools: ["JavaScript", "Chrome Extension", "Manifest V3", "HTML", "CSS"],
    image: "/jobyoink.webp",
    github: "https://github.com/ruchipotamsetti/jobyoink",
  },
  {
    title: "Bean Journal (In Progress)",
    description:
      "A full-stack coffee logging app where users track coffees they've tried and browse recipes to recreate drinks at home. Features custom design system with unique typography and color palette.",
    tools: ["Next.js", "TypeScript", "Supabase", "Prisma", "Tailwind CSS"],
    image: "/bean-journal.png",
    github: "https://github.com/ruchipotamsetti/bean-journal",
    live: "https://my-bean-journal.vercel.app/",
  },
  {
    title: "Portfolio",
    description: "A single page application that shows my skills and projects.",
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Three.js", "Vercel"],
    image: "/portfolio.png",
    github: "https://github.com/ruchipotamsetti/portfolio",
    live: "https://ruchitapotamsetti.vercel.app/",
  },
  {
    title: "MediConnect",
    description:
      "An AI triage platform with Eva, a conversational agent that mimics real nurse assessments using voice input and Gemini API. Features a Smart Queue for real-time doctor-patient matching.",
    tools: ["React", "Gemini API", "Speech Recognition"],
    image: "/mediconnect.jpg",
    github: "https://github.com/ruchipotamsetti/MediConnect",
    live:"https://gator-quad.vercel.app/",
  },
  {
    title: "Expensio",
    description:
      "A web-based expense tracker that allows users to add, update, and delete expenses with automatic total calculation. Uses Entity Framework Core with in-memory database for lightweight data storage.",
    tools: ["ASP.NET MVC", "C#", "Entity Framework Core", "Bootstrap"],
    github: "https://github.com/ruchipotamsetti/Expensio",
  },
  {
    title: "Todo App",
    description:
      "A Todo App created using React + Chakra + Golang. Using MongoDB as the database. Hosted using Railways.",
    tools: ["React", "Chakra", "Golang", "MongoDB", "Tanstack Query"],
    image: "/todo2.png",
    github: "https://github.com/ruchipotamsetti/Todo",
  },
  {
    title: "Multi-Tool Research Agent",
    description:
      "An intelligent agent that processes uploaded research papers to extract content, classify domain, summarize findings, retrieve related works, and suggest novel research directions.",
    tools: ["Python", "Spacy", "Groq", "PyMuPDF", "Streamlit"],
    image: "/multi-tool-ra.png",
    github: "https://github.com/ruchipotamsetti/multi-tool-ra",
    live: "https://multi-tool-ra.streamlit.app/",
  },
];

/**
 * Grouped skill inventory.
 */
export const skillCategories: SkillCategory[] = [
  {
    label: "Frontend Development",
    items: [
      { icon: "nextjs", title: "Next.js" },
      { icon: "react", title: "React" },
      { icon: "tailwind", title: "Tailwind CSS" },
      { icon: "mui", title: "Material UI" },
      { icon: "typescript", title: "TypeScript" },
      { icon: "html", title: "HTML" },
      { icon: "css", title: "CSS" },
      
    ],
  },
  {
    label: "Backend Development",
    items: [
      { icon: "cpp", title: "C++" },
      { icon: "python", title: "Python" },
      { icon: "java", title: "Java" },
      { icon: "nodejs", title: "Node.js" },
      { icon: "supabase", title: "Supabase" },
      {icon: "prisma", title: "Prisma"},
      { icon: "postgres", title: "PostgreSQL" },
      { icon: "mongodb", title: "MongoDB" },
      { icon: "redis",     title: "Redis" },
    ],
  },
  {
    label: "Cloud and DevOps",
    items: [
      { icon: "git", title: "Git" },
      {icon: "cicd", title: "CI/CD"},
      { icon: "docker", title: "Docker" },
      { icon: "kafka",      title: "Apache Kafka" },
      { icon: "kubernetes", title: "Kubernetes" },
      { icon: "aws", title: "AWS" },
    ],
  },
  {
    label: "Tools and Technologies",
    items: [
      { icon: "vscode", title: "VS Code" },
      { icon: "vercel", title: "Vercel" },
      { icon: "vite", title: "Vite" },
      { icon: "streamlit", title: "Streamlit" },
      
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
