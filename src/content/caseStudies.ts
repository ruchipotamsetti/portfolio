/**
 * Project write-ups shown at /projects/[slug].
 *
 * Every number and claim here comes from the project's own repository
 * (README, commit history, bench/report/perf-report.md for StreamRank,
 * extract.js for JobYoink). Text wrapped in `backticks` renders as inline code.
 */

export interface CaseStudyFact {
  readonly label: string;
  readonly value: string;
}

export interface Decision {
  readonly title: string;
  readonly why: string;
  readonly tradeoff: string;
}

export type Block =
  | { readonly kind: "p"; readonly text: string }
  | { readonly kind: "list"; readonly items: readonly string[] }
  | { readonly kind: "steps"; readonly items: readonly string[] }
  | { readonly kind: "flow"; readonly nodes: readonly { readonly name: string; readonly detail: string }[] }
  | { readonly kind: "decisions"; readonly items: readonly Decision[] }
  | {
      readonly kind: "table";
      readonly head: readonly string[];
      readonly rows: readonly (readonly string[])[];
      readonly caption?: string;
    }
  | { readonly kind: "code"; readonly text: string };

export interface CaseStudySection {
  readonly id: string;
  readonly heading: string;
  readonly blocks: readonly Block[];
}

export interface CaseStudy {
  readonly slug: string;
  readonly title: string;
  readonly area: string;
  readonly summary: string;
  readonly facts: readonly CaseStudyFact[];
  readonly tools: readonly string[];
  readonly github?: string;
  readonly live?: string;
  /** Button text for the live link. Defaults to "Try it live". */
  readonly liveLabel?: string;
  readonly media: {
    readonly src: string;
    readonly alt: string;
    readonly width: number;
    readonly height: number;
    /** Optional demo video; `src` above is then its poster image. */
    readonly video?: string;
  };
  /** Image used when the page is shared (1200 × 630). */
  readonly shareImage: string;
  readonly sections: readonly CaseStudySection[];
  /** Character pose shown next to the closing section. */
  readonly closingDoodle: string;
}

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "streamrank",
    title: "StreamRank",
    area: "Backend and data",
    summary:
      "A small version of how streaming services pick what you see next. Clicks stream through Kafka, recommendations come from collaborative filtering, and Redis keeps them fast. I built it in March 2026, then came back in October to measure what was slow and fix it.",
    facts: [
      { label: "Role", value: "Solo project" },
      { label: "Built", value: "March 2026, performance work in October 2026" },
      { label: "Status", value: "Runs locally with Docker" },
    ],
    tools: ["Python", "Apache Kafka", "Redis", "scikit-learn", "Streamlit", "Docker", "pytest"],
    github: "https://github.com/ruchipotamsetti/StreamRank",
    media: {
      src: "/projects/streamrank-demo-poster.webp",
      alt: "StreamRank demo: picking a user, clicking titles and watching the recommendations update",
      width: 1280,
      height: 614,
      video: "/projects/streamrank-demo.mp4",
    },
    shareImage: "/og/streamrank.png",
    sections: [
      {
        id: "what-it-does",
        heading: "What it does",
        blocks: [
          {
            kind: "p",
            text: "You pick a user, browse a catalogue of movies and series, and click a title to \"watch\" it. Each click becomes an event on a Kafka topic. A consumer picks it up, updates that user's click counts in Redis, and the recommendations column refreshes based on what users with similar taste have watched. A stats column shows click counts, the most watched title and a genre breakdown.",
          },
        ],
      },
      {
        id: "how-it-works",
        heading: "How it works",
        blocks: [
          {
            kind: "flow",
            nodes: [
              { name: "Streamlit UI", detail: "Sends a click event" },
              { name: "Kafka", detail: "Topic `user-clicks`" },
              { name: "Consumer", detail: "Counts clicks per user" },
              { name: "Redis", detail: "Click counts and cached recommendations" },
              { name: "Recommender", detail: "Cosine similarity between users" },
            ],
          },
          {
            kind: "p",
            text: "Each user is a vector of click counts, one number per title. To recommend titles for a user, the recommender measures how similar that user's vector is to everyone else's (cosine similarity), then scores every title the user hasn't seen by how much similar users clicked it, weighted by how similar they are.",
          },
          {
            kind: "p",
            text: "Recommendations are cached in Redis under `recs:{user}`. A request checks the cache first and only runs the model on a miss, then stores the result for 60 seconds. A cache hit takes about 0.2 ms.",
          },
        ],
      },
      {
        id: "decisions",
        heading: "Design decisions",
        blocks: [
          {
            kind: "decisions",
            items: [
              {
                title: "Put Kafka between the UI and the model",
                why: "The UI only publishes an event and moves on. Counting clicks happens in a separate consumer, so a slow update never holds up a click, and more consumers could be added later.",
                tradeoff: "A click reaches Redis a few milliseconds after the UI sends it. That gap caused the stale-cache bug described below.",
              },
              {
                title: "Cache recommendations, don't recompute them per request",
                why: "Running the model on every request would redo the same work whenever nothing has changed. Serving repeat requests from Redis keeps them fast no matter how many users there are.",
                tradeoff: "A cached list can go stale. The 60-second TTL limits how long, and the consumer now also deletes a user's cached list as soon as their clicks change.",
              },
              {
                title: "Use collaborative filtering with cosine similarity",
                why: "No training step, and every recommendation can be explained: these users clicked what you clicked, and they also watched this.",
                tradeoff: "It compares the user with every other user on each cache miss, so the cost grows with the number of users. Matrix factorization would scale better and is on the list below.",
              },
            ],
          },
        ],
      },
      {
        id: "making-it-faster",
        heading: "Making it faster",
        blocks: [
          {
            kind: "p",
            text: "In October I added a benchmark that loads up to 10,000 simulated users and measures cache misses, cache hits, the recommender on its own, and end-to-end throughput from Kafka to Redis, plus a script that measures memory. It found three problems, and each fix went in as its own commit so it could be measured on its own.",
          },
          {
            kind: "steps",
            items: [
              "One network round trip per user. To recompute recommendations, the code asked Redis for the list of users with `KEYS`, then fetched each user's clicks one request at a time. At 1,000 users that's 1,000 round trips of about 0.2 to 0.3 ms each. Now it lists users with `SCAN` and sends every `HGETALL` in one pipeline. Cache misses got about 8 to 13 times faster at 100 to 5,000 users, and `SCAN` doesn't block Redis the way `KEYS` does.",
              "A similarity matrix nobody needed. The recommender computed similarity between every pair of users, a 10,000 × 10,000 matrix of about 800 MB at 10,000 users, and then used one row of it. Now it computes only that row. At 10,000 users it's about 2.6 times faster, peak memory dropped from 839 MB to 79 MB, and memory grows with the number of users instead of its square.",
              "One Redis write per event. The consumer sent an `HINCRBY` for each Kafka event and waited for the reply. Now it polls Kafka for up to 500 events at a time and writes each batch in one pipeline. A single click is still written right away, because `poll()` returns as soon as anything arrives. Throughput went from 2,130–3,337 to 4,745–4,957 events per second, which is as fast as the benchmark can send them.",
            ],
          },
          {
            kind: "table",
            head: ["Measurement", "Before", "After"],
            rows: [
              ["Cache miss, 100 users", "29.3–29.6 ms", "3.5–3.7 ms"],
              ["Cache miss, 1,000 users", "255–265 ms", "22–33 ms"],
              ["Cache miss, 5,000 users", "1,314–1,396 ms", "104–113 ms"],
              ["Recommender, 10,000 users × 500 titles", "893–903 ms", "330–352 ms"],
              ["Recommender peak memory, 10,000 users", "839 MB", "79 MB"],
              ["Kafka to Redis throughput", "2,130–3,337 events/s", "4,745–4,957 events/s"],
            ],
            caption: "Median (p50) ranges from 3 runs per side with warm services, alternating before and after runs. Memory measured with tracemalloc. The full report is in the repo at bench/report/perf-report.md.",
          },
        ],
      },
      {
        id: "checking-the-numbers",
        heading: "Checking the numbers",
        blocks: [
          {
            kind: "p",
            text: "The first comparison was wrong. The baseline had run on Docker containers started 9 seconds earlier, while the improved version ran on services that had been up for two hours, so the first speedups (including a \"19×\") were too high. I reran both sides 3 times each with warm services, alternating between them so any change in the laptop's load hit both equally, and only quote those numbers.",
          },
          {
            kind: "p",
            text: "Two things got slightly worse, and I'd rather say so. On the 10-user demo data the recommender went from 0.10 ms to 0.14–0.26 ms, because computing one row has more fixed overhead than one big matrix call. That's still less than a single Redis round trip, and cache misses at 10 users got about twice as fast overall. Loading click data now holds every Redis reply at once, so its peak memory at 5,000 users rose from 3.9 MB to 6.1 MB.",
          },
        ],
      },
      {
        id: "stale-cache",
        heading: "A bug the benchmark found",
        blocks: [
          {
            kind: "p",
            text: "After a click, the app deleted the user's cached recommendations and recomputed them straight away. But the consumer writes the click to Redis about 3 ms later. If the recompute read Redis first, it missed the click and cached the old list for the next 60 seconds. The benchmark caught this 3 times in 1,600 trials.",
          },
          {
            kind: "p",
            text: "The fix gives the app read-your-writes. After each batch, the consumer stores the last Kafka offset it applied, in the same pipeline and after the click writes, and deletes the cached recommendations of every user whose clicks changed. The app waits until the offset of its own click shows up before recomputing. The test for the fix reported 0 stale reads in 600 trials, though that test also changed the benchmark's click flow, so it isn't a like-for-like comparison.",
          },
        ],
      },
      {
        id: "ai",
        heading: "Using AI, and checking it",
        blocks: [
          {
            kind: "p",
            text: "I did the performance work with Claude Code. Before keeping any change, I had it checked against the original code: an equivalence test loads the old `recommender.py` and `consumer.py` straight from git (commit `943cb99`), feeds the same input to old and new code, and compares the results. All 11 tests pass. Recommended titles and their order match exactly for every user. Scores differ only in the last bits of floating-point precision (at most 7.3 × 10⁻¹⁶ relative), because numpy adds the numbers in a different order.",
          },
          {
            kind: "p",
            text: "Making scores bit-for-bit identical would have meant computing the full matrix again. Since the titles and order never change and the UI shows scores to 2 decimals, I chose to accept rounding-level differences, and the test checks titles exactly and scores to within 1e-12.",
          },
        ],
      },
      {
        id: "next",
        heading: "What I'd do next",
        blocks: [
          {
            kind: "list",
            items: [
              "Replace the pure-Python loop that builds the user × title array. At 1,000 users it's now the slowest part, which is why the recommender barely improved at that size.",
              "Keep a sparse matrix up to date as clicks arrive instead of rebuilding it on every cache miss.",
              "Try matrix factorization (SVD) for better recommendations at larger scale.",
              "Run it in the cloud with serverless Kafka and Redis so anyone can try it without Docker.",
            ],
          },
        ],
      },
    ],
    closingDoodle: "/character/new_idea.webp",
  },
  {
    slug: "jobyoink",
    title: "JobYoink",
    area: "Frontend and product",
    summary:
      "A Chrome extension that copies a job posting's details and description in one click, ready to paste into Claude or ChatGPT. I built it for my own job search, because every application started with the same tedious copy and paste.",
    facts: [
      { label: "Role", value: "Solo project" },
      { label: "Built", value: "December 2026" },
      { label: "Status", value: "Version 1.3.1, published on the Chrome Web Store" },
    ],
    tools: ["JavaScript", "Chrome Extension", "Manifest V3", "HTML", "CSS"],
    github: "https://github.com/ruchipotamsetti/jobyoink",
    live: "https://chromewebstore.google.com/detail/ikdnfoolhpimkopiblhmphjgkihimllp",
    liveLabel: "Get it on the Chrome Web Store",
    media: {
      src: "/projects/jobyoink-popup.webp",
      alt: "The JobYoink popup in light and dark mode, showing a Software Engineer job at Baseten with its details",
      width: 1560,
      height: 1358,
    },
    shareImage: "/og/jobyoink.png",
    sections: [
      {
        id: "why",
        heading: "Why I built it",
        blocks: [
          {
            kind: "p",
            text: "Every application went the same way. Find a job I liked, open the posting, click \"See more\", drag my cursor from the job title down to the last bullet, accidentally grab the Apply button and half a cookie banner, clean it up, then paste it into Claude to tailor my resume. Then do it again for the next posting.",
          },
          {
            kind: "p",
            text: "The worst part was the details that mattered most. Was the role remote or hybrid? What was the pay? That information sat in a sidebar or a header, away from the description, and I kept missing it.",
          },
        ],
      },
      {
        id: "what-it-does",
        heading: "What it does",
        blocks: [
          {
            kind: "p",
            text: "Click the icon or press Alt+J on a job posting. JobYoink shows a preview with the title, company, location, location type, employment type, department, pay and job ID, plus a clean description. Everything can be edited before copying. \"Yoink JD\" copies the details and description; \"Yoink with prompt\" drops them into a resume-tailoring prompt you write once and reuse.",
          },
          {
            kind: "code",
            text: "Role: Software Engineer\nCompany: Baseten\nLocation: San Francisco\nLocation Type: Hybrid\nEmployment Type: Full time\nDepartment: EPD\nCompensation: $200K – $400K\nJob ID: Not listed\n\n--- JOB DESCRIPTION ---\n...",
          },
        ],
      },
      {
        id: "six-sites",
        heading: "Six job sites, six different places to look",
        blocks: [
          {
            kind: "p",
            text: "Most career pages include the job as hidden schema.org `JobPosting` data for search engines, so reading that looks like the easy answer. Testing on live postings showed that the hidden data is sometimes wrong, sometimes incomplete, and sometimes missing.",
          },
          {
            kind: "table",
            head: ["Site", "What goes wrong", "What JobYoink does"],
            rows: [
              ["Ashby", "The hidden data marks hybrid jobs as remote", "Trusts the visible details panel over the hidden data"],
              ["Lever", "The hidden data leaves out the last sections of the posting", "Reads the page's sections down to the Apply button"],
              ["Workable and Rippling", "The hidden data is incomplete, and Rippling labels its details with icons instead of words", "Reads the page elements directly"],
              ["Workday", "Shows a list of other jobs beside the one you opened", "Reads fields only inside the open job, and takes the company from the site address (thehartford becomes The Hartford)"],
              ["Greenhouse", "Has no hidden job data at all", "Reads the page, and takes the job ID from the link"],
            ],
          },
        ],
      },
      {
        id: "how-it-decides",
        heading: "How it decides what to trust",
        blocks: [
          {
            kind: "p",
            text: "Each supported site has a small entry in a `SITES` list that says where its fields live. On top of that, the extractor works through its sources in a fixed order and stops at the first one that has an answer. For the description:",
          },
          {
            kind: "steps",
            items: [
              "Text you've highlighted on the page. If you select something, you know best.",
              "The page itself, on sites whose hidden data is incomplete (Lever, Workable, Rippling, Workday).",
              "The hidden `JobPosting` data.",
              "Known selectors for popular job sites.",
              "As a last resort, the largest block of text that reads like a job description.",
            ],
          },
          {
            kind: "p",
            text: "The details follow the same idea: site-specific spots first, then labelled values on the page (\"Location Type: Hybrid\"), then the hidden data, and only then keywords near the title or in the description.",
          },
        ],
      },
      {
        id: "decisions",
        heading: "Design decisions",
        blocks: [
          {
            kind: "decisions",
            items: [
              {
                title: "Say \"Not listed\" instead of guessing",
                why: "If a field is blank, you can't tell a missing detail from a failed grab. So missing fields say \"Not listed\", and anything worked out from the description text, rather than read from a labelled field, is marked \"(from description)\".",
                tradeoff: "The output looks less complete at first glance, but you can trust what's there.",
              },
              {
                title: "Make every site's output look the same",
                why: "Location type always reads Remote, Hybrid or On-site, so \"100% Remote\" becomes Remote. Company is the name shown on the page, not a legal entity name: \"The Hartford\", not \"Hartford Fire Ins. Co\".",
                tradeoff: "Each new site needs its quirks mapped, so new sites need testing before I call them supported.",
              },
              {
                title: "No servers, and as few permissions as possible",
                why: "It runs on pages you're reading during a job search, so nothing should leave the browser. It asks only for `activeTab` and `scripting` to read the tab you click it on, and `storage` for your prompt template. No host permissions, no network requests, and under 500 lines of plain JavaScript with no framework or build step.",
                tradeoff: "No shared fixes from a server: when a job site redesigns its page, the fix ships as an extension update.",
              },
              {
                title: "Give it a look of its own",
                why: "The design is based on newspaper classifieds: newsprint, ink, and a yellow highlighter, like circling a job ad in the Sunday paper. The job details sit inside a dashed coupon border with a scissors mark. My first draft used solid yellow and thick black outlines, and looked too much like Mailchimp and Gumroad, so the yellow became a highlighter mark only, with thin rules instead of outlines.",
                tradeoff: "A strong look is a matter of taste. It also needed a dark version, so it follows the system's light or dark mode.",
              },
            ],
          },
        ],
      },
      {
        id: "testing",
        heading: "Testing it",
        blocks: [
          {
            kind: "p",
            text: "I tested each version on live job postings. A test across all six sites turned up the Lever, Workable and Rippling problems above, plus the Greenhouse job ID and the Workday company name, and version 1.2.0 fixed them. LinkedIn, Indeed and Glassdoor have selectors but need a signed-in browser to test, so I don't list them as supported yet.",
          },
        ],
      },
      {
        id: "next",
        heading: "What's next",
        blocks: [
          {
            kind: "list",
            items: [
              "Test LinkedIn and Indeed with a signed-in browser.",
              "Add Firefox support.",
            ],
          },
        ],
      },
    ],
    closingDoodle: "/character/new_idea.webp",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
