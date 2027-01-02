/**
 * All the words on the site, except the project write-ups (see caseStudies.ts).
 */

export const email = "ruchita.potamsetti@outlook.com";
export const resume = "/Ruchita_Potamsetti_Resume.pdf";

export const intro = {
  name: "Ruchita Potamsetti",
  line: "I am a software engineer who builds products that make my life easier, and eventually yours.",
} as const;

export interface SocialLink {
  readonly label: string;
  readonly href: string;
}

export const socials: readonly SocialLink[] = [
  { label: "Email", href: `mailto:${email}` },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ruchita-potamsetti/" },
  { label: "GitHub", href: "https://github.com/ruchipotamsetti" },
  { label: "X", href: "https://x.com/ruchita_twts" },
];

/** The menu. On the home page each item also belongs to one lily. */
export const sections = [
  { name: "Projects", href: "/projects", note: "Things I built, mostly to make my days easier" },
  { name: "Experience", href: "/experience", note: "Where I have worked and what I built there" },
  { name: "About", href: "/about", note: "How I got here, and how I work" },
] as const;

export interface Project {
  readonly title: string;
  /** One short sentence. The write-ups hold the details. */
  readonly line: string;
  /** The first link is also where the picture goes. */
  readonly links: readonly {
    readonly label: string;
    readonly href: string;
    readonly kind: "live" | "store" | "write-up" | "github";
  }[];
  readonly picture: {
    readonly src: string;
    readonly alt: string;
    readonly width: number;
    readonly height: number;
    /** The part to keep in view when the picture is cropped, as a CSS object-position. */
    readonly focus: string;
  };
}

/** The panels of the painted screen, in order. The first one starts open. */
export const projects: readonly Project[] = [
  {
    title: "Year End Notes",
    line: "Friends fill a jar with notes, sealed until January\u00a01. My idea and art direction, built with Claude.",
    links: [
      { label: "Visit the site", href: "https://yearendnotes.vercel.app/", kind: "live" },
    ],
    picture: { src: "/projects/panel-year-end-notes.webp", alt: "The Year End Notes home page", width: 1040, height: 546, focus: "50% 50%" },
  },
  {
    title: "JobYoink",
    line: "Copies a job post in one click, ready for Claude or ChatGPT.",
    links: [
      { label: "Chrome Web Store", href: "https://chromewebstore.google.com/detail/ikdnfoolhpimkopiblhmphjgkihimllp", kind: "store" },
      { label: "How I built it", href: "/projects/jobyoink", kind: "write-up" },
      { label: "Code", href: "https://github.com/ruchipotamsetti/jobyoink", kind: "github" },
    ],
    picture: { src: "/projects/panel-jobyoink.webp", alt: "The JobYoink popup with the details of a job post", width: 758, height: 1320, focus: "50% 0%" },
  },
  {
    title: "Bean Journal",
    line: "Suggests coffee drinks you can make with what you already own. Still in progress.",
    links: [
      { label: "Visit the site", href: "https://my-bean-journal.vercel.app/", kind: "live" },
    ],
    picture: { src: "/projects/panel-bean-journal.webp", alt: "The Bean Journal home page", width: 1000, height: 630, focus: "50% 30%" },
  },
  {
    title: "StreamRank",
    line: "A movie recommender that changes with every click.",
    links: [
      { label: "How I built it", href: "/projects/streamrank", kind: "write-up" },
      { label: "Code", href: "https://github.com/ruchipotamsetti/StreamRank", kind: "github" },
    ],
    picture: { src: "/projects/panel-streamrank.webp", alt: "StreamRank with a list of movies and its recommendations", width: 710, height: 532, focus: "0% 0%" },
  },
  {
    title: "Research Agent",
    line: "Upload a research paper and get back a short digest.",
    links: [
      { label: "Try it", href: "https://multi-tool-ra.streamlit.app/", kind: "live" },
      { label: "Code", href: "https://github.com/ruchipotamsetti/multi-tool-ra", kind: "github" },
    ],
    picture: { src: "/projects/panel-research-agent.webp", alt: "The research assistant with a paper uploaded", width: 1000, height: 701, focus: "0% 0%" },
  },
];

/** One sentence under the panels: "Smaller things: [title], [note], and [title], [note]." */
export const smallerProjects: readonly { readonly title: string; readonly href: string; readonly note: string }[] = [
  { title: "The Midnight Sale", href: "https://ruchipotamsetti.github.io/midnight-sale/", note: "a clay film" },
  {
    title: "TeleVitality Connect",
    href: "https://github.com/ruchipotamsetti/TeleVitality_Connect",
    note: "a telemedicine project by a team of\u00a04",
  },
];

export interface Job {
  readonly id: string;
  readonly organization: string;
  readonly when: string;
  readonly about: string;
  readonly built: readonly string[];
  readonly tools: readonly string[];
}

/** Newest first. There is one lily picture per job, from bud to full bloom. */
export const jobs: readonly Job[] = [
  {
    id: "intersect",
    organization: "Intersect Healthcare Systems",
    when: "Technical Lead since October 2026, joined as Software Engineer in July 2026",
    about: "Software for watching over patients at home, with a tablet and a pulse oximeter.",
    built: [
      "Built an API that links each monitoring device to the right patient, so every reading goes to the right person.",
      "Wrote 176 tests for it, the first in the repository. They caught all 6 bugs planted to check them.",
      "Went back with questions twice before coding, which caught two problems in the brief.",
    ],
    tools: ["Python", "FastAPI", "MongoDB", "pytest", "HL7 FHIR"],
  },
  {
    id: "uf-intern",
    organization: "University of Florida, Sun Lab",
    when: "Software Engineer Intern, January to April 2026",
    about: "Tools for researchers who study tissue with mass spectrometry.",
    built: [
      "Built a lasso tool to outline tissue regions, instead of drawing them by hand in vendor software. It answers in under 0.7 seconds (p50) on 36,000-point images.",
      "Built a desktop monitor that reads the time left on the lab's 3 instruments and sends an alert when a run is nearly done.",
    ],
    tools: ["Python", "Dash", "Plotly", "Tesseract OCR"],
  },
  {
    id: "uf-assistant",
    organization: "University of Florida, Sun Lab",
    when: "Graduate Student Assistant, July to December 2025",
    about: "A team of AI agents that writes and runs analysis code. A teammate designed it; this was my part.",
    built: [
      "Moved it from a local Llama 3 model to GPT-4o.",
      "Fixed the code it kept getting wrong by changing how the code agent returns its answers.",
    ],
    tools: ["Python", "LangChain", "GPT-4o", "Ollama"],
  },
  {
    id: "ness",
    organization: "Ness Digital Engineering",
    when: "Software Engineer, February 2023 to July 2024",
    about: "Pearson Test Prep, where people practice for IT, nursing and health exams.",
    built: [
      "Rebuilt it from Angular in Next.js and React.",
      "Owned the results screen from start to finish, so people can see what to study next.",
      "Fixed about 45 defects before release.",
    ],
    tools: ["JavaScript", "Next.js", "React", "Material UI"],
  },
];

export const schools: readonly string[] = [
  "M.S. in Computer Science, University of Florida, 2024 to 2026",
  "B.E. in Computer Engineering, Savitribai Phule Pune University, 2018 to 2022",
];

/** How Ruchita works, each one backed by something she did. */
export const habits: readonly { readonly title: string; readonly body: string }[] = [
  {
    title: "I ask before I build",
    body: "I went back with questions twice before writing any code. That caught a request that could not have worked.",
  },
  {
    title: "I test it, then break it",
    body: "I had 6 bugs planted in my own work to see if my tests were any good. They caught every one.",
  },
  {
    title: "I check what AI writes",
    body: "I build with Claude Code and GitHub Copilot. I keep a change only once tests show it is right.",
  },
];
