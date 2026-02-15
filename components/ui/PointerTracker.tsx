"use client";

import { useEffect } from "react";

/**
 * Tracks pointer position and exposes it as CSS custom properties
 * (--pointer-x, --pointer-y) on the document root. Used by radial
 * gradient backgrounds that follow the cursor.
 */
export default function PointerTracker(): null {
  useEffect(() => {
    const root = document.documentElement;
    let rafId: number | null = null;

    const handlePointerMove = (event: PointerEvent) => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }

      rafId = requestAnimationFrame(() => {
        const x = Math.round((event.clientX / window.innerWidth) * 100);
        const y = Math.round((event.clientY / window.innerHeight) * 100);
        root.style.setProperty("--pointer-x", `${x}%`);
        root.style.setProperty("--pointer-y", `${y}%`);
      });
    };

    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return null;
}
