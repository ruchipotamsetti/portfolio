"use client";

import { useEffect, useRef } from "react";
import type { JSX } from "react";
import { gsap } from "gsap";
import { usePrefersReducedMotion } from "@hooks/usePrefersReducedMotion";

/**
 * CustomCursor renders a small filled dot and a larger transparent ring that
 * follow the pointer with slight GSAP-driven lag (quickTo). On hover over
 * interactive elements the dot hides and the ring grows in the accent color.
 * All colors come from CSS variables in globals.css, so the cursor stays
 * visible in both the light and dark themes.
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

    let hoveredEl: HTMLElement | null = null;

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest(INTERACTIVE_SELECTOR) as HTMLElement | null;
      if (interactive) {
        hoveredEl = interactive;
        /* Hide the dot, expand the ring as a highlight around the element */
        gsap.to(dot, {
          scale: 0,
          opacity: 0,
          duration: 0.2,
          overwrite: "auto",
        });
        /* Colors come from CSS (.is-hovering), so they follow the current theme */
        ring.classList.add("is-hovering");
        gsap.to(ring, {
          scale: 1.8,
          duration: 0.25,
          overwrite: "auto",
        });
        /* Lift the button slightly */
        gsap.to(interactive, {
          scale: 1.05,
          duration: 0.25,
          overwrite: "auto",
        });
      }
    };

    const handlePointerOut = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest(INTERACTIVE_SELECTOR) as HTMLElement | null;
      if (interactive || hoveredEl) {
        const el = interactive || hoveredEl;
        /* Restore dot and ring */
        gsap.to(dot, {
          scale: 1,
          opacity: 1,
          duration: 0.2,
          overwrite: "auto",
        });
        ring.classList.remove("is-hovering");
        gsap.to(ring, {
          scale: 1,
          duration: 0.25,
          overwrite: "auto",
        });
        /* Reset button scale */
        if (el) {
          gsap.to(el, {
            scale: 1,
            duration: 0.25,
            overwrite: "auto",
          });
        }
        hoveredEl = null;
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
