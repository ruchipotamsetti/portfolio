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
  readonly subheading: string;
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
  quote: "Building intelligent systems that make technology more human",
  subheading: "Software Development Intern at the University of Florida",
  characters: [
    "/character/coding.png",
    "/character/debugging.png",
    "/character/deploying.png",
    "/character/drinking_coffee.png",
    "/character/excited.png",
    "/character/excited_about_new_feature.png",
    "/character/explaining_code.png",
    "/character/in_the_zone.png",
    "/character/new_idea-removebg-preview.png",
    "/character/peeking.png",
    "/character/thinking_2.png",
    "/character/video_call-removebg-preview.png",
    "/character/waving-removebg-preview.png",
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
    role: "Software Development Intern",
    organization: "SunLab, University of Florida College of Medicine",
    period: "January 2026 - Present",
    bullets: [
      "Designed and implemented an interactive ROI (Region of Interest) selection module in the SAMI pipeline using Dash, enabling researchers to focus downstream analysis (pathways, biomarkers) on targeted spatial regions instead of full datasets.",
      "Improved exploratory analysis efficiency by introducing lasso-based spatial selection with dual visualization modes: Cluster View and Molecule Heatmap View, allowing users to isolate specific clusters or molecular intensity patterns with minimal manual effort.",
    ],
  },
  {
    role: "Software Developer - Student Assistant",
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
    title: "MediConnect",
    description:
      "An AI triage platform with Eva, a conversational agent that mimics real nurse assessments using voice input and Gemini API. Features a Smart Queue for real-time doctor-patient matching.",
    tools: ["React", "Gemini API", "Speech Recognition"],
    image: "/mediconnect.jpg",
    github: "https://github.com/ruchipotamsetti/MediConnect",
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
    title: "Portfolio",
    description: "A single page application that shows my skills and projects.",
    tools: ["Next.js", "Material UI", "Vercel"],
    image: "/portfolio.png",
    github: "https://github.com/ruchipotamsetti/portfolio",
    live: "https://ruchitapotamsetti.vercel.app/",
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
      { icon: "html", title: "HTML" },
      { icon: "css", title: "CSS" },
      { icon: "mui", title: "Material UI" },
      { icon: "typescript", title: "TypeScript" },
      { icon: "nextjs", title: "Next.js" },
      { icon: "react", title: "React" },
    ],
  },
  {
    label: "Backend Development",
    items: [
      { icon: "cpp", title: "C++" },
      { icon: "python", title: "Python" },
      { icon: "java", title: "Java" },
      { icon: "postgres", title: "PostgreSQL" },
      { icon: "mongodb", title: "MongoDB" },
    ],
  },
  {
    label: "Cloud and DevOps",
    items: [{ icon: "git", title: "Git" }],
  },
  {
    label: "Tools and Technologies",
    items: [
      { icon: "vscode", title: "VS Code" },
      { icon: "vercel", title: "Vercel" },
      { icon: "vite", title: "Vite" },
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
