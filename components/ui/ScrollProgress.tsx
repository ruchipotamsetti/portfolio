"use client";

import type { JSX } from "react";
import { useContext, useEffect, useState } from "react";
import { LenisContext } from "./SmoothScroller";

/**
 * ScrollProgress renders a thin top bar reflecting reading progress.
 */
export default function ScrollProgress(): JSX.Element {
  const lenis = useContext(LenisContext);
  const [progress, setProgress] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(mediaQuery.matches);

    const handleMediaChange = (event: MediaQueryListEvent) => {
      setIsReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handleMediaChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, []);

  useEffect(() => {
    if (isReducedMotion) {
      return undefined;
    }

    const computeProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) {
        setProgress(0);
        return;
      }
      const current = window.scrollY;
      setProgress(Math.min(Math.max(current / scrollHeight, 0), 1));
    };

    if (lenis) {
      const handleLenisScroll = ({ scroll, limit }: { scroll: number; limit: number }) => {
        if (limit <= 0) {
          setProgress(0);
          return;
        }
        setProgress(Math.min(Math.max(scroll / limit, 0), 1));
      };

      lenis.on("scroll", handleLenisScroll);
      computeProgress();

      return () => {
        lenis.off("scroll", handleLenisScroll);
      };
    }

    const handleScroll = () => computeProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    computeProgress();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isReducedMotion, lenis]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[999] h-1 bg-transparent">
      <div
        className="h-full origin-left bg-[var(--nav-hover-color)] transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
