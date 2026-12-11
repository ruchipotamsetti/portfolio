"use client";

import type { JSX } from "react";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@components/ui/ThemeToggle";
import { heroContent } from "@content/portfolio";
import { trackClick } from "@/lib/analytics";

const NAVIGATION_ITEMS: ReadonlyArray<{ readonly id: string; readonly label: string }> = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

/**
 * Header: name, four section links, the color theme switch and a Resume button.
 * It sticks to the top of the window, so the links stay reachable after the hero.
 * Once the page scrolls it tightens up and gains a bottom border. On phones the
 * links move to their own row under the name, so all four stay visible without a menu.
 */
export default function Header(): JSX.Element {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const goToSection = useCallback((event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (!section) return; /* On a project page the link goes to /#section on the home page. */
    event.preventDefault();
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.pushState(null, "", `#${sectionId}`);
  }, []);

  /* Arriving at /#section from another page: scroll there once the page has laid out.
     Runs on every route change, because client-side links (like "Back to all projects")
     keep this header mounted. */
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return undefined;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <header className="site-header-bar" data-scrolled={scrolled}>
      <div className="site-header wrap">
        <Link href="/" className="wordmark">
          RUCHITA.
        </Link>
        <nav className="nav-links" aria-label="Sections">
          {NAVIGATION_ITEMS.map((item) => (
            <a key={item.id} href={`/#${item.id}`} className="nav-link" onClick={(event) => goToSection(event, item.id)}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <a
            href={heroContent.resume}
            download="Ruchita_Potamsetti_Resume.pdf"
            className="btn btn-fill btn-small"
            {...trackClick("Resume download", { location: "header" })}
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4v11" />
              <path d="m7 10 5 5 5-5" />
              <path d="M5 20h14" />
            </svg>
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}
