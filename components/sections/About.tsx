"use client";

import { useCallback } from "react";
import type { JSX } from "react";
import { experienceEntries } from "@content/portfolio";
import { usePrefersReducedMotion } from "@hooks/usePrefersReducedMotion";
import { useScrollTrigger, type ScrollTriggerSetup } from "@hooks/useScrollTrigger";

/** Bio text — preserved exactly from previous implementation. */
const BIO_TEXT =
  "I'm the kind of engineer who gets genuinely curious about why something works, not just that it works. I like sitting at the edge of a problem long enough to understand it properly before jumping into solutions. I've worked across enough domains and tech stacks to know that the tools change,  the thinking doesn't.";

/**
 * About narrates Ruchita's path and surfaces her professional experience timeline.
 * The transition from Hero to About is continuous — as the hero content fades out,
 * the About heading begins sliding in from the left as part of the same scroll
 * movement. Bio text reveals word-by-word with scrub, and experience milestones
 * pop in with stagger.
 */
export default function About(): JSX.Element {
  const prefersReducedMotion = usePrefersReducedMotion();

  const setupAboutScroll = useCallback<ScrollTriggerSetup>(
    ({ scope, gsap, selector }) => {
      const heading = selector(".about-heading");
      const bioWords = selector(".bio-word");
      const milestones = selector(".about-milestone");
      const cards = selector(".about-card");

      if (prefersReducedMotion) {
        gsap.set([heading, bioWords, milestones, cards], { opacity: 1, x: 0, y: 0 });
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

      /* ── Horizontal milestones pop in ── */
      gsap.set(milestones, { opacity: 0, scale: 0.7, y: 20 });
      gsap.to(milestones, {
        opacity: 1,
        scale: 1,
        y: 0,
        stagger: 0.12,
        ease: "back.out(1.4)",
        force3D: true,
        scrollTrigger: {
          trigger: selector(".about-timeline"),
          start: "top 80%",
          end: "top 50%",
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
            I build things. I break things. I figure out why. Repeat.
          </h2>
        </div>

        {/* ── Bio text with word-by-word reveal ── */}
        <p className="max-w-3xl text-base leading-relaxed text-slate-300">
          {BIO_TEXT.split(" ").map((word, i) => (
            <span key={i} className="mr-1 inline-block overflow-hidden">
              <span className="bio-word inline-block">{word}</span>
            </span>
          ))}
        </p>

        {/* ── Timeline — vertical centered (mobile) / horizontal (desktop) ── */}
        <div className="about-timeline relative">
          {/* Connecting line — vertical on mobile, horizontal on desktop */}
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/10 md:left-0 md:top-[7px] md:h-px md:w-full md:translate-x-0" />

          <div className="flex flex-col items-center gap-8 md:flex-row md:gap-0 md:justify-between">
            {experienceEntries.map((entry) => (
              <div
                key={`${entry.role}-${entry.period}`}
                className="about-milestone relative flex flex-col items-center md:px-2"
              >
                {/* Dot */}
                <div className="relative z-10 mb-2 h-3.5 w-3.5 rounded-full border-2 border-[var(--nav-hover-color)] bg-slate-950" />
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  {entry.period.split(" - ")[0]}
                </p>
                <p className="mt-1 max-w-[10rem] text-center text-xs font-medium text-slate-200">
                  {entry.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Experience cards ── */}
        <div className="about-cards grid gap-8">
          {experienceEntries.map((entry) => (
            <article
              key={`${entry.role}-${entry.period}`}
              className="about-card will-change-transform-opacity rounded-3xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur"
            >
              <header>
                <h3 className="text-lg font-semibold text-slate-50 sm:text-xl">
                  {entry.role}
                  <span className="block text-sm font-normal text-slate-300/90 sm:inline sm:pl-2">
                    | {entry.organization}
                  </span>
                </h3>
                <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">
                  {entry.period}
                </p>
              </header>
              <ul className="mt-4 space-y-2 text-sm text-slate-200">
                {entry.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span className="mt-1 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--nav-hover-color)]" />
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
