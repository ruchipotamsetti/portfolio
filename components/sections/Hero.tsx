"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { JSX } from "react";
import { heroContent } from "@content/portfolio";
import { usePrefersReducedMotion } from "@hooks/usePrefersReducedMotion";
import { useScrollTrigger, type ScrollTriggerSetup } from "@hooks/useScrollTrigger";
import { trackClick } from "@/lib/analytics";

const SOCIAL_ICONS: Record<string, JSX.Element> = {
  github: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.2.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.1-1.2-1.4-1.2-1.4-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.8.8 2.6 1.2.3-.7.5-1.2.5-1.2-2.6-.3-5.3-1.3-5.3-5.9 0-1.3.5-2.4 1.2-3.3-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.4 1.2a11.6 11.6 0 0 1 6.2 0c2.4-1.5 3.4-1.2 3.4-1.2.6 1.6.2 2.8.1 3.1.8.9 1.2 2 1.2 3.3 0 4.7-2.7 5.6-5.3 5.9.4.3.7 1 .7 2.1v3.1c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"
        clipRule="evenodd"
      />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.56v-5.57c0-1.33 0-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.38-1.85c3.62 0 4.29 2.38 4.29 5.47v6.27ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14Zm-1.78 13h3.57V9H3.56v11.43ZM22.23 0H1.77A1.77 1.77 0 0 0 0 1.77v20.46C0 23.4.6 24 1.77 24h20.46A1.77 1.77 0 0 0 24 22.23V1.77A1.77 1.77 0 0 0 22.23 0Z"
      />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.25 4.5H3.75A2.25 2.25 0 0 0 1.5 6.75v10.5A2.25 2.25 0 0 0 3.75 19.5h16.5a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 20.25 4.5Zm-.3 1.5-7.95 6.15a.75.75 0 0 1-.94 0L3.11 6h16.84ZM3 17.06V7.63l7.05 5.45c.43.33.96.52 1.5.52s1.07-.19 1.5-.52L21 7.63v9.43a.75.75 0 0 1-.75.75H3.75A.75.75 0 0 1 3 17.06Z"
      />
    </svg>
  ),
};

/**
 * Configuration for each doodle character in the floating collage.
 * Positions, sizes, rotations, and animation delays define the layout.
 */
const DOODLE_CONFIG = [
  {
    // Main character — large, centered
    wrapperClass:
      "doodle-char doodle-char--main absolute inset-[12%] z-10 flex items-center justify-center",
    imageClass: "doodle-img relative h-full w-full animate-doodle-float-1",
    bubbleClass: "doodle-bubble absolute inset-[-10%] rounded-full",
    rotation: 0,
  },
  {
    // Secondary — top-left corner, pulled outside
    wrapperClass:
      "doodle-char doodle-char--secondary absolute -left-[12%] -top-[8%] z-20",
    imageClass:
      "doodle-img relative h-24 w-24 -rotate-6 animate-doodle-float-2 sm:h-28 sm:w-28 md:h-32 md:w-32",
    bubbleClass: "doodle-bubble absolute inset-[-18%] rounded-full",
    rotation: -6,
  },
  {
    // Tertiary — bottom-right corner, pulled outside
    wrapperClass:
      "doodle-char doodle-char--tertiary absolute -bottom-[8%] -right-[12%] z-20",
    imageClass:
      "doodle-img relative h-24 w-24 rotate-6 animate-doodle-float-3 sm:h-28 sm:w-28 md:h-32 md:w-32",
    bubbleClass: "doodle-bubble absolute inset-[-18%] rounded-full",
    rotation: 6,
  },
] as const;

/** Number of visible doodle slots in the collage. */
const SLOT_COUNT = DOODLE_CONFIG.length;

/** Interval (ms) between cycling one slot to a new image. */
const CYCLE_INTERVAL_MS = 3500;

/**
 * Returns `count` unique random indices from [0, max).
 */
function pickRandom(max: number, count: number): number[] {
  const indices = Array.from({ length: max }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices.slice(0, count);
}

/**
 * Hero introduces Ruchita with a pinned cinematic scroll moment.
 * The heading reveals character by character, followed by her role, a one-line
 * intro, credentials, availability, the resume button, and social links — then the entire hero fades out as the user
 * scrolls into the About section, creating a continuous narrative transition.
 *
 * The avatar column is replaced with a floating doodle collage —
 * three black-and-white hand-drawn character poses arranged in
 * a layered, gently bobbing composition that cycles through all
 * available character illustrations.
 */
export default function Hero(): JSX.Element {
  const prefersReducedMotion = usePrefersReducedMotion();
  const allCharacters = heroContent.characters;

  /* Start with deterministic indices [0,1,2] to avoid hydration mismatch,
     then shuffle on mount so returning visitors see variety. */
  const [visibleIndices, setVisibleIndices] = useState<number[]>([0, 1, 2]);
  const [prevIndices, setPrevIndices] = useState<number[]>([0, 1, 2]);
  const [transitioning, setTransitioning] = useState<boolean[]>([false, false, false]);
  const hasMounted = useRef(false);

  /* Track which slot is next to cycle */
  const nextSlotRef = useRef(0);

  /* Randomise on first client render */
  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      const initial = pickRandom(allCharacters.length, SLOT_COUNT);
      setVisibleIndices(initial);
      setPrevIndices(initial);
    }
  }, [allCharacters.length]);

  /* Cycle one slot at a time to a new random image */
  useEffect(() => {
    if (allCharacters.length <= SLOT_COUNT) return undefined;

    const interval = setInterval(() => {
      const slot = nextSlotRef.current;
      nextSlotRef.current = (slot + 1) % SLOT_COUNT;

      setVisibleIndices((prev) => {
        const usedSet = new Set(prev);
        const candidates: number[] = [];
        for (let i = 0; i < allCharacters.length; i++) {
          if (!usedSet.has(i)) candidates.push(i);
        }
        if (candidates.length === 0) return prev;
        const pick = candidates[Math.floor(Math.random() * candidates.length)];

        /* Snapshot current as "previous" for the outgoing layer */
        setPrevIndices([...prev]);

        /* Mark this slot as transitioning */
        setTransitioning((t) => {
          const next = [...t];
          next[slot] = true;
          return next;
        });

        /* After the CSS transition finishes, clear the transitioning flag */
        setTimeout(() => {
          setTransitioning((t) => {
            const next = [...t];
            next[slot] = false;
            return next;
          });
        }, 1200);

        const next = [...prev];
        next[slot] = pick;
        return next;
      });
    }, CYCLE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [allCharacters.length]);

  const setupHeroScroll = useCallback<ScrollTriggerSetup>(
    ({ scope, gsap, selector }) => {
      const chars = selector(".hero-char");
      const subheading = selector(".hero-subheading");
      const quote = selector(".hero-quote");
      const ctaBtn = selector(".hero-cta-btn");
      const socialLinks = selector(".hero-social-link");
      const doodleChars = selector(".doodle-char");
      const content = selector(".hero-content");

      if (prefersReducedMotion) {
        gsap.set([chars, subheading, quote, ctaBtn, socialLinks, doodleChars], {
          opacity: 1,
          y: 0,
          yPercent: 0,
          scale: 1,
        });
        return;
      }

      /* Initial hidden states */
      gsap.set(chars, { yPercent: 110, opacity: 0 });
      gsap.set(subheading, { opacity: 0, y: 20 });
      gsap.set(quote, { opacity: 0, y: 20 });
      gsap.set(ctaBtn, { opacity: 0, scale: 0.92 });
      gsap.set(socialLinks, { opacity: 0, y: 10 });
      gsap.set(doodleChars, { opacity: 0, scale: 0.7, y: 30 });

      /* ── Entrance timeline — plays automatically on page load ── */
      const entrance = gsap.timeline({ delay: 0.15 });

      entrance.to(
        subheading,
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", force3D: true },
        0,
      );

      entrance.to(
        chars,
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.03,
          duration: 0.5,
          ease: "power2.out",
          force3D: true,
        },
        0.15,
      );

      entrance.to(
        doodleChars,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: "back.out(1.2)",
          force3D: true,
        },
        0.4,
      );

      entrance.to(
        quote,
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", force3D: true },
        0.7,
      );

      entrance.to(
        ctaBtn,
        { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.4)", force3D: true },
        0.9,
      );

      entrance.to(
        socialLinks,
        {
          opacity: 1,
          y: 0,
          stagger: 0.05,
          duration: 0.3,
          ease: "power2.out",
          force3D: true,
        },
        1.0,
      );

      /* ── Scroll-triggered exit — fades hero out as user scrolls past ── */
      gsap.timeline({
        scrollTrigger: {
          trigger: scope,
          start: "top top",
          end: () =>
            `+=${window.innerWidth < 768 ? window.innerHeight * 0.6 : window.innerHeight * 1}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
        },
      }).to(content, {
        opacity: 0,
        scale: 0.95,
        y: -40,
        duration: 1,
        ease: "power2.in",
        force3D: true,
      });
    },
    [prefersReducedMotion],
  );

  const heroRef = useScrollTrigger({
    callback: setupHeroScroll,
    deps: [prefersReducedMotion],
  });

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pb-12 pt-24 sm:px-6 md:py-0"
    >
      {/* Radial gradient backdrop */}
      <div className="hero-background pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(96,165,250,0.32),transparent_60%),radial-gradient(circle_at_80%_30%,rgba(147,197,253,0.14),transparent_70%)] blur-3xl" />

      {/* Main content wrapper — target for exit animation */}
      <div className="hero-content will-change-transform-opacity relative z-10 grid w-full max-w-6xl items-center gap-6 sm:gap-8 lg:gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        {/* Copy column */}
        <div className="space-y-6 text-left md:space-y-7">
          <p className="hero-subheading text-lg font-medium text-[var(--nav-hover-color)] sm:text-xl">
            {heroContent.role}
          </p>

          {/* Character-by-character heading. Screen readers get the name once via aria-label. */}
          <h1
            aria-label={heroContent.name}
            className="!mt-2 text-3xl font-semibold text-slate-50 sm:text-5xl md:text-6xl"
          >
            {heroContent.name.split(" ").map((word, wi, words) => (
              <span key={wi} className="inline-flex" aria-hidden="true">
                {word.split("").map((char, ci) => (
                  <span key={ci} className="inline-block overflow-hidden">
                    <span className="hero-char inline-block">{char}</span>
                  </span>
                ))}
                {wi < words.length - 1 && <span>&nbsp;</span>}
              </span>
            ))}
          </h1>

          <p className="hero-quote max-w-xl text-base text-slate-200/90 sm:text-xl">
            {heroContent.intro}
          </p>

          <ul className="hero-quote hero-credentials space-y-1.5 text-sm text-slate-300 sm:text-base">
            {heroContent.credentials.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>

          <p className="hero-quote hero-availability flex items-center gap-2.5 text-sm font-medium text-slate-100 sm:text-base">
            <span className="h-2 w-2 flex-shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
            {heroContent.availability}
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={heroContent.resume}
              download="Ruchita_Potamsetti_Resume.pdf"
              {...trackClick("Resume download", { location: "hero" })}
              className="hero-cta-btn rounded-full bg-slate-50 px-5 py-3 sm:px-6 text-sm font-semibold text-slate-900 shadow-[0_0_0_0_rgba(96,165,250,0.4)] transition hover:bg-slate-200 animate-[cta-pulse_2.5s_ease-in-out_infinite]"
            >
              Download resume
            </a>
            <a
              href="#projects"
              {...trackClick("See my work")}
              className="hero-social-link flex h-11 items-center rounded-full border border-white/15 px-4 text-sm sm:px-5 font-semibold text-slate-200 transition hover:text-[var(--nav-hover-color)]"
            >
              See my work
            </a>
            <div className="flex gap-3">
              {heroContent.socials.map((social) => {
                const key = social.label.toLowerCase();
                return (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    {...trackClick("Social link", { site: key, location: "hero" })}
                    className="hero-social-link flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-slate-200 transition hover:text-[var(--nav-hover-color)]"
                  >
                    {SOCIAL_ICONS[key] ?? (
                      <span className="text-xs font-semibold">{social.label[0]}</span>
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Doodle collage column */}
        <div className="doodle-showcase relative mx-auto mt-8 aspect-square w-52 sm:mt-0 sm:w-72 md:w-80 lg:w-[22rem]">
          {/* Soft glow disc behind the collage */}
          <div className="doodle-glow pointer-events-none absolute inset-[-15%] rounded-full opacity-40 blur-3xl" />

          {DOODLE_CONFIG.map((cfg, slotIndex) => {
            const charIndex = visibleIndices[slotIndex];
            const prevCharIndex = prevIndices[slotIndex];
            const isTransitioning = transitioning[slotIndex];
            return (
              <div key={slotIndex} className={cfg.wrapperClass}>
                <div className={cfg.imageClass}>
                  {/* Light bubble background */}
                  <div className={cfg.bubbleClass} />

                  {/* Outgoing image — fades & scales down */}
                  {isTransitioning && prevCharIndex !== charIndex && (
                    <Image
                      src={allCharacters[prevCharIndex]}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 22rem, 18rem"
                      className="doodle-fade-out object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)]"
                      unoptimized
                    />
                  )}

                  {/* Incoming image — fades & scales in */}
                  <Image
                    src={allCharacters[charIndex]}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 22rem, 18rem"
                    className={`object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)] ${
                      isTransitioning ? "doodle-fade-in" : ""
                    }`}
                    priority={slotIndex === 0}
                    unoptimized
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
