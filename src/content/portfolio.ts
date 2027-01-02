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
  /** What kind of thing it is, in a word or two. */
  readonly kind: string;
  readonly description: string;
  /** Two or three facts, each one checkable. */
  readonly facts: readonly string[];
  readonly tools: readonly string[];
  /** The first link is also where the picture goes. */
  readonly links: readonly {
    readonly label: string;
    readonly href: string;
    readonly kind: "live" | "store" | "write-up" | "github";
  }[];
  readonly picture: {
    readonly src: string;
    readonly alt: string;
    /** Height of the frame when it is 1080 wide. */
    readonly height: number;
    /** Demo video, played without sound while it is on screen. `src` is its first frame. */
    readonly video?: string;
  };
}

/** Shown left, right, left, right. */
export const projects: readonly Project[] = [
  {
    title: "Year End Notes",
    kind: "Website",
    description:
      "Make a jar, share the link, and friends and family leave you notes with doodles and stickers. It stays sealed until midnight on January 1, in your own time zone.",
    facts: [
      "Friends need no account to leave a note.",
      "It held 14 jars and 37 notes five days after it went live.",
      "Built with Claude from my idea. I set the art direction and tested it by hand.",
    ],
    tools: ["Next.js", "Supabase", "Vercel"],
    links: [{ label: "Visit the site", href: "https://yearendnotes.vercel.app/", kind: "live" }],
    picture: {
      src: "/projects/yearendnotes-demo-poster.webp",
      video: "/projects/yearendnotes-demo.mp4",
      alt: "Year End Notes: the home page, then a note being written and dropped into a jar",
      height: 567,
    },
  },
  {
    title: "JobYoink",
    kind: "Chrome extension",
    description:
      "Copies the details and description of a job post in one click, ready to paste into Claude or ChatGPT.",
    facts: [
      "Works on six job sites, and each one hides its details in a different place.",
      "If a detail is missing, it says so.",
      "No servers and no network requests.",
    ],
    tools: ["JavaScript", "Manifest V3"],
    links: [
      {
        label: "Chrome Web Store",
        href: "https://chromewebstore.google.com/detail/ikdnfoolhpimkopiblhmphjgkihimllp",
        kind: "store",
      },
      { label: "How I built it", href: "/projects/jobyoink", kind: "write-up" },
      { label: "Code", href: "https://github.com/ruchipotamsetti/jobyoink", kind: "github" },
    ],
    picture: { src: "/projects/wall-jobyoink.webp", alt: "The JobYoink popup in light and dark", height: 800 },
  },
  {
    title: "StreamRank",
    kind: "Backend",
    description:
      "A movie recommender that keeps up with you. Every click streams through Kafka into Redis and shapes what it shows next.",
    facts: [
      "Cached picks come back in about 0.2\u00a0ms (p50).",
      "Peak memory at 10,000 users went from 839\u00a0MB to 79\u00a0MB.",
      "Claude Code suggested the speedups. I kept them only after 11 tests showed the picks had not changed.",
    ],
    tools: ["Python", "Kafka", "Redis", "scikit-learn", "Docker"],
    links: [
      { label: "How I built it", href: "/projects/streamrank", kind: "write-up" },
      { label: "Code", href: "https://github.com/ruchipotamsetti/StreamRank", kind: "github" },
    ],
    picture: {
      src: "/projects/streamrank-demo-poster.webp",
      video: "/projects/streamrank-demo.mp4",
      alt: "StreamRank: picking a user, clicking titles and watching the recommendations change",
      height: 760,
    },
  },
  {
    title: "Research Agent",
    kind: "AI tool",
    description:
      "Upload a research paper and get a short digest: its field, a summary, keywords, related work and ideas for what to study next.",
    facts: [
      "Llama 3.3 70B, through Groq, sorts the paper, sums it up and suggests next steps.",
      "spaCy picks out the keywords and names.",
    ],
    tools: ["Python", "Groq", "spaCy", "Streamlit"],
    links: [
      { label: "Try it", href: "https://multi-tool-ra.streamlit.app/", kind: "live" },
      { label: "Code", href: "https://github.com/ruchipotamsetti/multi-tool-ra", kind: "github" },
    ],
    picture: {
      src: "/projects/wall-research-agent.webp",
      alt: "The research assistant with an uploaded paper and its summary",
      height: 600,
    },
  },
];

export const smallerProjects: readonly { readonly title: string; readonly href: string; readonly note: string }[] = [
  {
    title: "The Midnight Sale",
    href: "https://ruchipotamsetti.github.io/midnight-sale/",
    note: "A small clay film about a mouse who sells milk by candlelight.",
  },
  {
    title: "Bean Journal",
    href: "https://my-bean-journal.vercel.app/",
    note: "A coffee journal that suggests drinks you can make with what you already own. Still in progress.",
  },
  {
    title: "TeleVitality Connect",
    href: "https://github.com/ruchipotamsetti/TeleVitality_Connect",
    note: "A telemedicine platform by a team of 4. I built the Go APIs for doctor accounts and wrote 49 unit tests.",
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

/** The short version of `jobs`, for the About page. */
export const path: readonly { readonly role: string; readonly place: string; readonly when: string }[] = [
  { role: "Technical Lead", place: "Intersect Healthcare Systems", when: "2026 to now" },
  { role: "Software Engineer Intern", place: "University of Florida, Sun Lab", when: "2026" },
  { role: "Graduate Student Assistant", place: "University of Florida, Sun Lab", when: "2025" },
  { role: "Software Engineer", place: "Ness Digital Engineering", when: "2023 to 2024" },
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
