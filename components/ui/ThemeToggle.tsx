"use client";

import type { JSX } from "react";
import { useCallback, useEffect, useState } from "react";

/** What the visitor picked. "system" follows the device's light or dark setting. */
type ThemePreference = "system" | "light" | "dark";

export const THEME_STORAGE_KEY = "portfolio-theme-preference";

const ORDER: readonly ThemePreference[] = ["system", "light", "dark"];
const LABELS: Record<ThemePreference, string> = { system: "System", light: "Light", dark: "Dark" };

function readPreference(): ThemePreference {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") return stored;
  } catch {
    /* Storage can be unavailable (private mode, blocked cookies); fall back to system. */
  }
  return "system";
}

function applyPreference(preference: ThemePreference): void {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved = preference === "system" ? (prefersDark ? "dark" : "light") : preference;
  const root = document.documentElement;
  root.dataset.theme = resolved;
  root.style.colorScheme = resolved;
}

/**
 * Sets data-theme on <html> before the page paints, so there's no flash of the
 * wrong colors. Rendered as an inline script in the layout's <head>.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var p=localStorage.getItem('${THEME_STORAGE_KEY}');if(p!=='light'&&p!=='dark')p='system';var d=window.matchMedia('(prefers-color-scheme: dark)').matches;var r=p==='system'?(d?'dark':'light'):p;document.documentElement.dataset.theme=r;document.documentElement.style.colorScheme=r;}catch(e){document.documentElement.dataset.theme='dark';}})();`;

function ThemeIcon({ preference }: { readonly preference: ThemePreference }): JSX.Element {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (preference === "light") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    );
  }
  if (preference === "dark") {
    return (
      <svg {...common}>
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </svg>
  );
}

/**
 * ThemeToggle cycles the color theme: System (the default, follows the device),
 * then Light, then Dark. One small button, so it fits beside Resume on a phone.
 */
export default function ThemeToggle(): JSX.Element {
  const [preference, setPreference] = useState<ThemePreference>("system");

  useEffect(() => {
    setPreference(readPreference());
  }, []);

  /* Apply the choice, and while on System, follow the device if it changes. */
  useEffect(() => {
    applyPreference(preference);
    if (preference !== "system") return undefined;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyPreference("system");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [preference]);

  const cycle = useCallback(() => {
    setPreference((current) => {
      const next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length];
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        /* Not saved; the choice still applies for this visit. */
      }
      return next;
    });
  }, []);

  const next = ORDER[(ORDER.indexOf(preference) + 1) % ORDER.length];

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={cycle}
      aria-label={`Color theme: ${LABELS[preference]}. Switch to ${LABELS[next]}.`}
      title={`Theme: ${LABELS[preference]}`}
    >
      <ThemeIcon preference={preference} />
    </button>
  );
}
