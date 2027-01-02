"use client";

import type { JSX } from "react";
import { useTheme } from "@hooks/useTheme";

/** Switches the whole site between day (beige) and night (dark green). */
export default function ThemeSwitch(): JSX.Element {
  const [theme, toggle] = useTheme();
  return (
    <button type="button" className="plain-button" onClick={toggle}>
      {theme === "dark" ? "Switch to day" : "Switch to night"}
    </button>
  );
}
