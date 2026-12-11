import type { JSX } from "react";
import Image from "next/image";
import { heroContent } from "@content/portfolio";
import { trackClick } from "@/lib/analytics";

/**
 * Hero: role, name, a one-line intro, credentials, availability and the two
 * main actions, with three of Ruchita's character drawings in tinted bubbles.
 * No scroll effects; the page scrolls normally.
 */
export default function Hero(): JSX.Element {
  return (
    <section id="top" className="hero wrap">
      <div className="hero-copy">
        <p className="hero-role">{heroContent.role}</p>
        <h1 className="hero-name">{heroContent.name}</h1>
        <p className="hero-intro">{heroContent.intro}</p>
        <ul className="hero-credentials">
          {heroContent.credentials.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="hero-availability">
          <span className="availability-dot" aria-hidden="true" />
          {heroContent.availability}
        </p>
        <div className="hero-actions">
          <a
            href={heroContent.resume}
            download="Ruchita_Potamsetti_Resume.pdf"
            className="btn btn-fill"
            {...trackClick("Resume download", { location: "hero" })}
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4v11" />
              <path d="m7 10 5 5 5-5" />
              <path d="M5 20h14" />
            </svg>
            Download resume
          </a>
          <a href="#projects" className="btn btn-ghost" {...trackClick("See my work")}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="4" width="7" height="7" rx="1.5" />
              <rect x="13" y="4" width="7" height="7" rx="1.5" />
              <rect x="4" y="13" width="7" height="7" rx="1.5" />
              <rect x="13" y="13" width="7" height="7" rx="1.5" />
            </svg>
            See my work
          </a>
        </div>
      </div>

      <div className="hero-art-wrap" aria-hidden="true">
        <div className="hero-art">
          <div className="bubble t-lav hero-bubble-main">
            <Image src="/character/coding.webp" alt="" width={234} height={234} priority unoptimized />
          </div>
          <div className="bubble t-hon hero-bubble-top">
            <Image src="/character/new_idea.webp" alt="" width={97} height={97} unoptimized />
          </div>
          <div className="bubble t-orc hero-bubble-bottom">
            <Image src="/character/thinking_2.webp" alt="" width={85} height={85} unoptimized />
          </div>
        </div>
      </div>
    </section>
  );
}
