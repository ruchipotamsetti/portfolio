"use client";

import { useCallback, useRef, type ReactNode, type JSX } from "react";
import { scrollStore } from "@hooks/scrollStore";
import { usePrefersReducedMotion } from "@hooks/usePrefersReducedMotion";
import { useScrollTrigger, type ScrollTriggerSetup } from "@hooks/useScrollTrigger";

interface ScrollNarrativeProps {
  /** Page content — all portfolio sections rendered as children. */
  readonly children: ReactNode;
}

/**
 * Section color palettes — dark mode uses very dark, slightly varied hues;
 * light mode uses soft off-whites with subtle tonal shifts for atmosphere.
 */
const SECTION_COLORS_DARK = {
  hero: "#020617",
  about: "#030820",
  skills: "#05091e",
  projects: "#040718",
  contact: "#030614",
} as const;

const SECTION_COLORS_LIGHT = {
  hero: "#fafaff",
  about: "#f5f3ff",
  skills: "#ede9fe",
  projects: "#f5f3ff",
  contact: "#fafaff",
} as const;

/**
 * ScrollNarrative wraps the main content and creates a master GSAP timeline
 * that drives the BackgroundScene animation state across all sections.
 * It also renders a fixed background-color overlay that smoothly shifts
 * through the section color palette, reinforcing atmospheric transitions.
 *
 * Timeline maps the entire page scroll to a continuous energy arc:
 *   Hero (calm) → About (rising) → Skills (peak) → Projects (settling) → Contact (calm).
 */
export default function ScrollNarrative({ children }: ScrollNarrativeProps): JSX.Element {
  const prefersReducedMotion = usePrefersReducedMotion();
  const bgOverlayRef = useRef<HTMLDivElement>(null);

  const setupNarrativeTimeline = useCallback<ScrollTriggerSetup>(
    ({ scope, gsap }) => {
      if (prefersReducedMotion) {
        scrollStore.rotation = 0;
        scrollStore.lift = 0;
        scrollStore.glowIntensity = 0.08;
        scrollStore.waveAmplitude = 0;
        return;
      }

      const bgOverlay = bgOverlayRef.current;

      /* Pick section colors based on current theme */
      const isLight = document.documentElement.dataset.theme === "light";
      const SECTION_COLORS = isLight ? SECTION_COLORS_LIGHT : SECTION_COLORS_DARK;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scope,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      /* Hero phase — calm, flat ribbons (first ~20% of scroll) */
      tl.to(scrollStore, {
        rotation: 0,
        lift: 0,
        glowIntensity: 0.1,
        waveAmplitude: 0,
        duration: 20,
        ease: "none",
      }, 0);

      /* About phase — energy begins building (20–40%) */
      tl.to(scrollStore, {
        rotation: 0.2,
        lift: 0.25,
        glowIntensity: 0.18,
        waveAmplitude: 0.35,
        duration: 20,
        ease: "power1.inOut",
      });

      /* Skills phase — peak energy (40–60%) */
      tl.to(scrollStore, {
        rotation: 0.55,
        lift: 0.6,
        glowIntensity: 0.35,
        waveAmplitude: 1.0,
        skillsRevealProgress: 1,
        duration: 20,
        ease: "power1.inOut",
      });

      /* Projects phase — calming down (60–80%) */
      tl.to(scrollStore, {
        rotation: 0.35,
        lift: 0.3,
        glowIntensity: 0.2,
        waveAmplitude: 0.4,
        duration: 20,
        ease: "power1.inOut",
      });

      /* Contact phase — return to calm, mirroring Hero (80–100%) */
      tl.to(scrollStore, {
        rotation: 0,
        lift: 0,
        glowIntensity: 0.08,
        waveAmplitude: 0,
        duration: 20,
        ease: "power1.inOut",
      });

      /* ── Background color overlay shifts (synchronized with energy arc) ── */
      if (bgOverlay) {
        const colorTl = gsap.timeline({
          scrollTrigger: {
            trigger: scope,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          },
        });

        /* Start at hero color */
        gsap.set(bgOverlay, { backgroundColor: SECTION_COLORS.hero });

        /* Hero → About */
        colorTl.to(bgOverlay, {
          backgroundColor: SECTION_COLORS.about,
          duration: 20,
          ease: "none",
        });

        /* About → Skills */
        colorTl.to(bgOverlay, {
          backgroundColor: SECTION_COLORS.skills,
          duration: 20,
          ease: "none",
        });

        /* Skills → Projects */
        colorTl.to(bgOverlay, {
          backgroundColor: SECTION_COLORS.projects,
          duration: 20,
          ease: "none",
        });

        /* Projects → Contact */
        colorTl.to(bgOverlay, {
          backgroundColor: SECTION_COLORS.contact,
          duration: 20,
          ease: "none",
        });
      }
    },
    [prefersReducedMotion],
  );

  const narrativeRef = useScrollTrigger({
    callback: setupNarrativeTimeline,
    deps: [prefersReducedMotion],
  });

  return (
    <>
      {/* Fixed color overlay — sits above BackgroundScene (-z-10) and body gradient,
          but below page content. Opacity lets the body's pointer-gradient and
          the 3D scene bleed through while still shifting the ambient tone. */}
      <div
        ref={bgOverlayRef}
        className="pointer-events-none fixed inset-0 -z-[5] opacity-40"
        style={{ backgroundColor: SECTION_COLORS_DARK.hero }}
        aria-hidden="true"
      />

      <main ref={narrativeRef} className="relative mx-auto w-full max-w-6xl px-6 pb-16 md:pb-32">
        {children}
      </main>
    </>
  );
}
