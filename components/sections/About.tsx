"use client";

import { useCallback } from "react";
import type { JSX } from "react";
import { aboutContent, experienceEntries } from "@content/portfolio";
import { usePrefersReducedMotion } from "@hooks/usePrefersReducedMotion";
import { useScrollTrigger, type ScrollTriggerSetup } from "@hooks/useScrollTrigger";

/**
 * About opens with a short personal intro, then lists professional experience.
 * The heading slides in from the left, the bio reveals word by word with scrub
 * (screen readers get the full sentence once), and experience cards stagger in.
 */
export default function About(): JSX.Element {
  const prefersReducedMotion = usePrefersReducedMotion();

  const setupAboutScroll = useCallback<ScrollTriggerSetup>(
    ({ scope, gsap, selector }) => {
      const heading = selector(".about-heading");
      const bioWords = selector(".bio-word");
      const cards = selector(".about-card");

      if (prefersReducedMotion) {
        gsap.set([heading, bioWords, cards], { opacity: 1, x: 0, y: 0 });
        return;
      }

      /* ── Heading slides in from the left ── */
      gsap.set(heading, { opacity: 0, x: -60 });
      gsap.to(heading, {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: scope,
          start: "top 85%",
          end: "top 50%",
          scrub: true,
        },
      });

      /* ── Bio text reveals word by word ── */
      gsap.set(bioWords, { y: "100%", opacity: 0 });
      gsap.to(bioWords, {
        y: "0%",
        opacity: 1,
        stagger: 0.015,
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: scope,
          start: "top 70%",
          end: "top 35%",
          scrub: true,
        },
      });

      /* ── Experience cards stagger in ── */
      gsap.set(cards, { opacity: 0, y: 48 });
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: selector(".about-cards"),
          start: "top 80%",
          end: "top 40%",
          scrub: true,
        },
      });
    },
    [prefersReducedMotion],
  );

  const aboutRef = useScrollTrigger({ callback: setupAboutScroll, deps: [prefersReducedMotion] });

  return (
    <section id="about" ref={aboutRef} className="relative px-4 pb-16 pt-12 sm:px-6 md:pb-32 md:pt-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 md:gap-12">
        {/* ── Section header ── */}
        <div className="about-heading will-change-transform-opacity max-w-3xl text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
            About
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-50 sm:text-4xl">
            {aboutContent.heading}
          </h2>
        </div>

        {/* ── Bio: word-by-word reveal is visual only; screen readers read the sentence ── */}
        <p className="max-w-3xl text-base leading-relaxed text-slate-300">
          <span className="sr-only">{aboutContent.bio}</span>
          <span aria-hidden="true">
            {aboutContent.bio.split(" ").map((word, i) => (
              <span key={i} className="mr-1 inline-block overflow-hidden">
                <span className="bio-word inline-block">{word}</span>
              </span>
            ))}
          </span>
        </p>

        {/* ── Experience ── */}
        <h3 className="about-experience-title -mb-2 text-xl font-semibold text-slate-50 sm:text-2xl md:-mb-6">
          Experience
        </h3>
        <div className="about-cards grid gap-6 md:gap-8">
          {experienceEntries.map((entry) => (
            <article
              key={`${entry.role}-${entry.period}`}
              className="about-card will-change-transform-opacity rounded-3xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur"
            >
              <header>
                <h4 className="text-lg font-semibold text-slate-50 sm:text-xl">
                  {entry.role}
                  <span className="block text-sm font-normal text-slate-300/90 sm:inline sm:pl-2">
                    at {entry.organization}
                  </span>
                </h4>
                <p className="mt-1 text-sm text-slate-400">
                  {entry.period}
                </p>
                {entry.context ? (
                  <p className="about-context mt-3 text-sm italic text-slate-300">{entry.context}</p>
                ) : null}
              </header>
              <ul className="mt-4 space-y-2 text-sm text-slate-200">
                {entry.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span className="mt-1 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--nav-hover-color)]" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
