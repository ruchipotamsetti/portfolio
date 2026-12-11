"use client";

import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { JSX, ReactNode } from "react";
import { createContext, useEffect, useMemo, useRef, useState } from "react";

type LenisInstance = InstanceType<typeof Lenis>;

gsap.registerPlugin(ScrollTrigger);

/**
 * How quickly the page catches up with the wheel or trackpad, from 0 to 1.
 * Higher feels closer to normal browser scrolling; lower feels floatier.
 * Lenis's default is 0.1. This used to be 0.06, which made the page trail
 * well behind every scroll.
 */
const SCROLL_LERP = 0.12;

interface SmoothScrollerProps {
  readonly children: ReactNode;
}

export const LenisContext = createContext<LenisInstance | null>(null);

/**
 * SmoothScroller wires Lenis-based smooth scrolling with reduced-motion support.
 * Lenis runs on GSAP's ticker and tells ScrollTrigger about every scroll, so
 * scroll-linked animations move in step with the page instead of lagging it.
 */
export default function SmoothScroller({ children }: SmoothScrollerProps): JSX.Element {
  const lenisRef = useRef<LenisInstance | null>(null);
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
      lerp: SCROLL_LERP,
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    lenisRef.current = instance;
    setLenis(instance);

    /* One clock for both: GSAP's ticker drives Lenis (ticker time is in seconds, Lenis wants ms). */
    const onTick = (time: number) => {
      instance.raf(time * 1000);
    };
    instance.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const handlePreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        gsap.ticker.remove(onTick);
        instance.stop();
        instance.destroy();
        lenisRef.current = null;
        setLenis(null);
        document.documentElement.classList.remove("lenis");
        document.documentElement.classList.add("lenis-disabled");
      } else {
        window.location.reload();
      }
    };

    mediaQuery.addEventListener("change", handlePreferenceChange);

    return () => {
      mediaQuery.removeEventListener("change", handlePreferenceChange);
      gsap.ticker.remove(onTick);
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
