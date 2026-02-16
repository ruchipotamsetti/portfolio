"use client";

import Image from "next/image";
import { useCallback } from "react";
import type { JSX } from "react";
import { usePrefersReducedMotion } from "@hooks/usePrefersReducedMotion";
import { useScrollTrigger, type ScrollTriggerSetup } from "@hooks/useScrollTrigger";
import SkillConstellation from "@components/skills/SkillConstellation";

/**
 * Skills showcases capabilities with an animated 2D skill constellation.
 * Categories are grouped with color-coded accents and floating badge animations.
 * Entrance is driven by GSAP ScrollTrigger scrub for seamless scrollytelling.
 */
export default function Skills(): JSX.Element {
  const prefersReducedMotion = usePrefersReducedMotion();

  const setupSkillsScroll = useCallback<ScrollTriggerSetup>(
    ({ scope, gsap, selector }) => {
      const heading = selector(".skills-heading");
      const categories = selector(".skill-category");

      if (prefersReducedMotion) {
        gsap.set([heading, categories], { opacity: 1, y: 0 });
        return;
      }

      /* ── Heading entrance ── */
      gsap.set(heading, { opacity: 0, y: 30 });
      gsap.to(heading, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: scope,
          start: "top 80%",
          end: "top 55%",
          scrub: true,
        },
      });

      /* ── Category groups stagger in ── */
      gsap.set(categories, { opacity: 0, y: 40 });
      gsap.to(categories, {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: selector(".skills-constellation"),
          start: "top 85%",
          end: "top 45%",
          scrub: true,
        },
      });
    },
    [prefersReducedMotion],
  );

  const skillsRef = useScrollTrigger({ callback: setupSkillsScroll, deps: [prefersReducedMotion] });

  return (
    <section id="skills" ref={skillsRef} className="relative overflow-hidden px-4 pb-16 pt-12 sm:px-6 md:pb-32 md:pt-24">
      {/* Peeking character — right edge */}
      <div className="pointer-events-none absolute right-0 top-1/4 z-10 hidden w-28 sm:block md:w-36 lg:w-44">
        {/* Soft glow backdrop */}
        <div className="skills-peeking-glow absolute inset-[-30%] rounded-full" />
        <Image
          src="/character/peeking.png"
          alt="Peeking character"
          width={256}
          height={400}
          className="skills-peeking-char relative z-[1] object-contain"
          loading="lazy"
        />
      </div>
      <div className="mx-auto flex max-w-5xl flex-col gap-6 md:gap-10">
        {/* ── Section header ── */}
        <div className="skills-heading will-change-transform-opacity max-w-3xl text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
            Skills
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-50 sm:text-4xl">
            Technical depth across the stack
          </h2>
          <p className="mt-4 text-base text-slate-300">
            I have never met a layer of the stack I wasn&apos;t at least a little curious about. Frontend, backend, databases, infrastructure; I don&apos;t have a strong preference for where I work, just a strong preference for doing it well.
          </p>
        </div>

        {/* ── Animated skill constellation ── */}
        <div className="skills-constellation">
          <SkillConstellation />
        </div>
      </div>
    </section>
  );
}
