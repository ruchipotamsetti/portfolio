"use client";

import Lenis from "lenis";
import type { JSX, ReactNode } from "react";
import { createContext, useEffect, useMemo, useRef, useState } from "react";

type LenisInstance = InstanceType<typeof Lenis>;

interface SmoothScrollerProps {
  readonly children: ReactNode;
}

export const LenisContext = createContext<LenisInstance | null>(null);

/**
 * SmoothScroller wires Lenis-based smooth scrolling with reduced-motion support.
 */
export default function SmoothScroller({ children }: SmoothScrollerProps): JSX.Element {
  const lenisRef = useRef<LenisInstance | null>(null);
  const frameRef = useRef<number | null>(null);
  const [lenis, setLenis] = useState<LenisInstance | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (mediaQuery.matches) {
      document.documentElement.classList.add("lenis-disabled");
      return undefined;
    }

    document.documentElement.classList.remove("lenis-disabled");
    document.documentElement.classList.add("lenis");

    const instance = new Lenis({
      lerp: 0.06,
      smoothWheel: true,
    });

    lenisRef.current = instance;
    setLenis(instance);

    const onRaf = (time: number) => {
      instance.raf(time);
      frameRef.current = requestAnimationFrame(onRaf);
    };

    frameRef.current = requestAnimationFrame(onRaf);

    const handlePreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        instance.stop();
        instance.destroy();
        lenisRef.current = null;
        setLenis(null);
        if (frameRef.current !== null) {
          cancelAnimationFrame(frameRef.current);
        }
        document.documentElement.classList.remove("lenis");
        document.documentElement.classList.add("lenis-disabled");
      } else {
        window.location.reload();
      }
    };

    mediaQuery.addEventListener("change", handlePreferenceChange);

    return () => {
      mediaQuery.removeEventListener("change", handlePreferenceChange);
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
      instance.destroy();
      lenisRef.current = null;
      setLenis(null);
      document.documentElement.classList.remove("lenis");
      document.documentElement.classList.remove("lenis-disabled");
    };
  }, []);

  const contextValue = useMemo(() => lenis, [lenis]);

  return <LenisContext.Provider value={contextValue}>{children}</LenisContext.Provider>;
}
