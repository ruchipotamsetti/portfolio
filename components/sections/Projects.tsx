"use client";

import Image from "next/image";
import { useCallback, useRef } from "react";
import type { JSX } from "react";
import { projectsData } from "@content/portfolio";
import { usePrefersReducedMotion } from "@hooks/usePrefersReducedMotion";
import { useScrollTrigger, type ScrollTriggerSetup } from "@hooks/useScrollTrigger";

/** Pastel gradient palettes for placeholders, cycled by project index. */
const PLACEHOLDER_GRADIENTS = [
  ["#c4b5fd", "#818cf8"],  // violet → indigo
  ["#93c5fd", "#60a5fa"],  // sky → blue
  ["#86efac", "#34d399"],  // green → emerald
  ["#fca5a5", "#f472b6"],  // red → pink
  ["#fcd34d", "#fb923c"],  // amber → orange
  ["#a5b4fc", "#c084fc"],  // indigo → purple
];

/**
 * Projects highlights shipped work with GSAP-driven staggered entrances and
 * a 3D perspective tilt effect on hover (via mousemove + useRef, no library).
 * The first 3 cards animate together, and any remaining cards follow with a
 * slightly longer delay — creating a natural reading cadence.
 */
export default function Projects(): JSX.Element {
  const prefersReducedMotion = usePrefersReducedMotion();
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  /* ── 3D tilt on mouse move ── */
  const handleCardMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>, index: number) => {
      const el = cardRefs.current[index];
      if (!el || prefersReducedMotion) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale3d(1.02, 1.02, 1.02)`;
      el.style.transition = "transform 0.1s ease-out";
    },
    [prefersReducedMotion],
  );

  const handleCardMouseLeave = useCallback(
    (index: number) => {
      const el = cardRefs.current[index];
      if (!el) return;
      el.style.transform = "";
      el.style.transition = "transform 0.5s ease-out";
    },
    [],
  );

  /* ── Scroll-driven entrance animations ── */
  const setupProjectsScroll = useCallback<ScrollTriggerSetup>(
    ({ scope, gsap, selector }) => {
      const heading = selector(".project-heading");
      const cards = selector(".project-animate");
      const allCards = Array.from(cards) as HTMLElement[];

      if (prefersReducedMotion) {
        gsap.set([heading, ...allCards], { opacity: 1, y: 0 });
        return;
      }

      /* Heading entrance */
      gsap.set(heading, { opacity: 0, y: 30 });
      gsap.to(heading, {
        opacity: 1,
        y: 0,
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: scope,
          start: "top 80%",
          end: "top 55%",
          scrub: true,
        },
      });

      /* Split cards: first 3 together, rest follow */
      const firstBatch = allCards.slice(0, 3);
      const secondBatch = allCards.slice(3);

      gsap.set(allCards, { opacity: 0, y: 60 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: selector(".project-grid"),
          start: "top 80%",
          end: "top 30%",
          scrub: true,
        },
      });

      tl.to(firstBatch, {
        opacity: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.5,
        ease: "power2.out",
        force3D: true,
      });

      if (secondBatch.length > 0) {
        tl.to(
          secondBatch,
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.5,
            ease: "power2.out",
            force3D: true,
          },
          "-=0.15",
        );
      }
    },
    [prefersReducedMotion],
  );

  const projectsRef = useScrollTrigger({
    callback: setupProjectsScroll,
    deps: [prefersReducedMotion],
  });

  return (
    <section id="projects" ref={projectsRef} className="relative px-4 pb-16 pt-12 sm:px-6 md:pb-32 md:pt-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:gap-10">
        {/* ── Section header ── */}
        <div className="project-heading will-change-transform-opacity max-w-3xl text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
            Projects
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-50 sm:text-4xl">
            Building useful, human-centered tools
          </h2>
          <p className="mt-4 text-base text-slate-300">
            Each project explores how intelligent systems can support people—from
            triaging care to accelerating research discovery.
          </p>
        </div>

        {/* ── Project card grid ── */}
        <div className="project-grid grid gap-6 md:grid-cols-2">
          {projectsData.map((project, index) => (
            <article
              key={project.title}
              className="project-animate"
            >
              {/* Inner div handles hover tilt — outer handles GSAP scroll entrance */}
              <div
                ref={(el) => { cardRefs.current[index] = el; }}
                className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900/40 shadow-lg shadow-slate-900/40 backdrop-blur will-change-transform"
                onMouseMove={(e) => handleCardMouseMove(e, index)}
                onMouseLeave={() => handleCardMouseLeave(index)}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="relative h-40 w-full overflow-hidden bg-slate-950/50 sm:h-52">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    /* ── Dynamic placeholder ── */
                    (() => {
                      const grad = PLACEHOLDER_GRADIENTS[index % PLACEHOLDER_GRADIENTS.length];
                      return (
                        <div
                          className="project-placeholder flex h-full w-full items-center justify-center"
                          style={{
                            background: `linear-gradient(135deg, ${grad[0]}22, ${grad[1]}33)`,
                          }}
                        >
                          {/* Decorative dots grid */}
                          <div className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{
                            backgroundImage: `radial-gradient(circle, ${grad[0]} 1px, transparent 1px)`,
                            backgroundSize: "20px 20px",
                          }} />

                          {/* Project initial */}
                          <span
                            className="relative z-10 text-4xl font-bold sm:text-5xl"
                            style={{
                              background: `linear-gradient(135deg, ${grad[0]}, ${grad[1]})`,
                              WebkitBackgroundClip: "text",
                              WebkitTextFillColor: "transparent",
                              backgroundClip: "text",
                            }}
                          >
                            {project.title.charAt(0)}
                          </span>
                        </div>
                      );
                    })()
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-100">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300">
                      {project.description}
                    </p>
                  </div>
                  <ul className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wide text-slate-200/80">
                    {project.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-full border border-white/10 bg-slate-950/40 px-3 py-1"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center gap-3">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--nav-hover-color)] transition hover:text-slate-100"
                      >
                        GitHub ↗
                      </a>
                    ) : null}
                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--nav-hover-color)] transition hover:text-slate-100"
                      >
                        Live ↗
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
