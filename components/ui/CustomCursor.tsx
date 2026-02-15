"use client";

import { useEffect, useRef } from "react";
import type { JSX } from "react";
import { gsap } from "gsap";
import { usePrefersReducedMotion } from "@hooks/usePrefersReducedMotion";

/**
 * CustomCursor renders a small filled dot and a larger transparent ring that
 * follow the pointer with slight GSAP-driven lag (quickTo). On hover over
 * interactive elements the dot scales up and adopts the accent color.
 *
 * Hidden automatically on touch/coarse-pointer devices and when the user
 * prefers reduced motion — both via CSS media queries in globals.css.
 */
export default function CustomCursor(): JSX.Element {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring || prefersReducedMotion) return;

    /* Skip all listeners on touch/coarse-pointer devices — CSS hides elements,
       but we also avoid wasting CPU/battery on GSAP quickTo calculations. */
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    /* ── Pointer-following via GSAP quickTo (GPU-friendly) ── */
    const xDot = gsap.quickTo(dot, "x", { duration: 0.15, ease: "power2.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.15, ease: "power2.out" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power2.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power2.out" });

    const handlePointerMove = (e: PointerEvent) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
    };

    /* ── Interactive hover detection via event delegation ── */
    const INTERACTIVE_SELECTOR = "a, button, [role='button'], input, textarea, select";

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest(INTERACTIVE_SELECTOR)) {
        gsap.to(dot, {
          scale: 2.5,
          backgroundColor: "var(--nav-hover-color)",
          duration: 0.25,
          overwrite: "auto",
        });
        gsap.to(ring, {
          scale: 1.4,
          borderColor: "var(--nav-hover-color)",
          opacity: 0.5,
          duration: 0.25,
          overwrite: "auto",
        });
      }
    };

    const handlePointerOut = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest(INTERACTIVE_SELECTOR)) {
        gsap.to(dot, {
          scale: 1,
          backgroundColor: "#e2e8f0",
          duration: 0.25,
          overwrite: "auto",
        });
        gsap.to(ring, {
          scale: 1,
          borderColor: "rgba(255,255,255,0.2)",
          opacity: 1,
          duration: 0.25,
          overwrite: "auto",
        });
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerover", handlePointerOver);
    document.addEventListener("pointerout", handlePointerOut);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
    };
  }, [prefersReducedMotion]);

  /* Render nothing if reduced motion — CSS also hides via media query */
  if (prefersReducedMotion) return <></>;

  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
    </>
  );
}
