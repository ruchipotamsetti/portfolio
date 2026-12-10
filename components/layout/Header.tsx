"use client";

import type { JSX } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const NAVIGATION_ITEMS: Array<{ readonly id: string; readonly label: string }> = [
  { id: "hero", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

type DisplayMode = "light" | "dark";

const THEME_STORAGE_KEY = "portfolio-theme-preference";

const THEME_SWATCHES: Record<DisplayMode, Record<string, string>> = {
  light: {
    "--bg-primary": "#fafaff",
    "--bg-secondary": "#f5f3ff",
    "--bg-accent": "rgba(124, 58, 237, 0.14)",
    "--bg-accent-soft": "rgba(124, 58, 237, 0.07)",
    "--nav-base-color": "#2e1065",
    "--nav-hover-color": "#7c3aed",
    "--menu-hover-color": "#7c3aed",
  },
  dark: {
    "--bg-primary": "#020617",
    "--bg-secondary": "#020617",
    "--bg-accent": "rgba(59, 130, 246, 0.32)",
    "--bg-accent-soft": "rgba(59, 130, 246, 0.2)",
    "--nav-base-color": "#dbeafe",
    "--nav-hover-color": "#60a5fa",
    "--menu-hover-color": "#60a5fa",
  },
};

/**
 * Header renders the global navigation, a simple dark/light toggle icon,
 * and a responsive mobile menu.
 */
export default function Header(): JSX.Element {
  const [mode, setMode] = useState<DisplayMode>("dark");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const mobileToggleRef = useRef<HTMLButtonElement | null>(null);

  /* ── Restore persisted theme ── */
  useEffect(() => {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY) as DisplayMode | null;
    if (stored === "light" || stored === "dark") {
      setMode(stored);
    }
  }, []);

  /* ── Apply theme to :root ── */
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = mode;
    const palette = THEME_SWATCHES[mode];
    Object.entries(palette).forEach(([token, value]) => {
      root.style.setProperty(token, value);
    });
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  }, [mode]);

  /* ── Close mobile menu on outside click ── */
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    const handlePointerDown = (event: PointerEvent) => {
      const mobileNode = mobileMenuRef.current;
      const target = event.target as Node;
      if (mobileNode && mobileNode.contains(target)) return;
      // Let the hamburger's own click handler toggle the menu closed.
      if (mobileToggleRef.current?.contains(target)) return;
      setMobileMenuOpen(false);
    };

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, [mobileMenuOpen]);

  const handleScroll = useCallback((sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", `#${sectionId}`);
    } else {
      /* On a project page the sections live on the home page. */
      window.location.href = `/#${sectionId}`;
    }
    setMobileMenuOpen(false);
  }, []);

  /* ── Arriving at /#section from another page: scroll there once the page has laid out ──
     Runs on every route change, not just the first load, because client-side links
     (like "Back to all projects") keep this header mounted. */
  const pathname = usePathname();
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return undefined;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    }, 400);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  const toggleTheme = useCallback(() => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  const iconClasses = "h-5 w-5";

  /* Sun icon (shown in dark mode → click to go light) */
  const sunIcon = (
    <svg className={iconClasses} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );

  /* Moon icon (shown in light mode → click to go dark) */
  const moonIcon = (
    <svg className={iconClasses} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21 12.79A9 9 0 0 1 11.21 3 7 7 0 1 0 21 12.79Z" />
    </svg>
  );

  return (
    <header className="header px-4">
      {/* ── Desktop nav (inside pill) ── */}
      <div className="header-content hidden items-center justify-between px-5 py-3 md:flex" style={{ color: "var(--nav-base-color)" }}>
        {/* Spacer matching the theme toggle's width keeps the links centered */}
        <span className="w-9" aria-hidden="true" />

        {/* Nav links — center */}
        <nav className="flex items-center gap-2">
          {NAVIGATION_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="nav-link rounded-md px-4 py-2 text-sm font-medium transition-transform duration-200 hover:-translate-y-0.5"
              onClick={() => handleScroll(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Theme toggle — right side */}
        <button
          type="button"
          className="flex items-center justify-center rounded-md border border-transparent p-2 transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--nav-hover-color)]"
          onClick={toggleTheme}
          aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {mode === "dark" ? sunIcon : moonIcon}
        </button>
      </div>

      {/* ── Mobile nav (outside pill, always visible below md) ── */}
      <div className="flex w-full items-center justify-between px-2 py-3 md:hidden" style={{ color: "var(--nav-base-color)" }}>
        <button
          ref={mobileToggleRef}
          type="button"
          className="rounded-md p-2"
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
        >
          <svg className={iconClasses} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <button
          type="button"
          className="rounded-md p-2 transition-colors duration-200 hover:text-[var(--nav-hover-color)]"
          onClick={toggleTheme}
          aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {mode === "dark" ? sunIcon : moonIcon}
        </button>
      </div>

      {/* ── Mobile dropdown menu ── */}
      {mobileMenuOpen ? (
        <div
          ref={mobileMenuRef}
          className={`header-small absolute left-4 right-4 top-20 flex flex-col gap-2 rounded-xl border p-3 text-sm shadow-lg backdrop-blur md:hidden ${
            mode === "light"
              ? "border-violet-200/40 bg-[#fafaff]/95 text-violet-950"
              : "border-white/10 bg-slate-950/90 text-slate-200"
          }`}
        >
          {NAVIGATION_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link rounded-md px-4 py-2 text-left transition-colors ${
                mode === "light" ? "hover:bg-violet-50" : "hover:bg-white/10"
              }`}
              onClick={() => handleScroll(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </header>
  );
}
