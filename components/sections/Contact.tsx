import type { JSX } from "react";
import Image from "next/image";
import { contactDetails, heroContent } from "@content/portfolio";
import { trackClick } from "@/lib/analytics";

const iconProps = {
  "aria-hidden": true,
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const OutIcon = (): JSX.Element => (
  <svg {...iconProps} width={14} height={14}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

const GitHubIcon = (): JSX.Element => (
  <svg {...iconProps}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedInIcon = (): JSX.Element => (
  <svg {...iconProps}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

/**
 * Contact closes the page: what Ruchita is looking for and how to reach her.
 */
export default function Contact(): JSX.Element {
  const github = heroContent.socials.find((s) => s.label === "GitHub");
  const linkedin = heroContent.socials.find((s) => s.label === "LinkedIn");

  return (
    <section id="contact" className="section wrap">
      <div className="contact-card">
        <div className="bubble t-hon contact-bubble" aria-hidden="true">
          <Image src="/character/waving.webp" alt="" width={92} height={92} unoptimized />
        </div>
        <div className="contact-copy">
          <h2 className="contact-title">Let&apos;s talk.</h2>
          <p className="contact-text">
            I&apos;m looking for a full-time software engineering role. If you&apos;re hiring, or want to talk about
            something on this page, email me.
          </p>
          <div className="contact-actions">
            <a
              href={`mailto:${contactDetails.emailRaw}`}
              className="pbtn pbtn-dark"
              {...trackClick("Email link", { location: "contact" })}
            >
              <svg {...iconProps}>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              {contactDetails.emailRaw}
            </a>
            <a
              href={heroContent.resume}
              download="Ruchita_Potamsetti_Resume.pdf"
              className="pbtn pbtn-line"
              {...trackClick("Resume download", { location: "contact" })}
            >
              <svg {...iconProps}>
                <path d="M12 4v11" />
                <path d="m7 10 5 5 5-5" />
                <path d="M5 20h14" />
              </svg>
              Download resume
            </a>
          </div>
          <div className="contact-actions">
            {github ? (
              <a
                href={github.href}
                target="_blank"
                rel="noreferrer"
                className="pbtn pbtn-line"
                aria-label="GitHub profile, opens in a new tab"
                {...trackClick("Social link", { site: "github", location: "contact" })}
              >
                <GitHubIcon />
                GitHub
                <OutIcon />
              </a>
            ) : null}
            {linkedin ? (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noreferrer"
                className="pbtn pbtn-line"
                aria-label="LinkedIn profile, opens in a new tab"
                {...trackClick("Social link", { site: "linkedin", location: "contact" })}
              >
                <LinkedInIcon />
                LinkedIn
                <OutIcon />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
