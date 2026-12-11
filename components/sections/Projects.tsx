"use client";

import Image from "next/image";
import Link from "next/link";
import DemoVideo from "@components/ui/DemoVideo";
import { useCallback, useRef } from "react";
import type { JSX } from "react";
import { otherWork, projectsData } from "@content/portfolio";
import { usePrefersReducedMotion } from "@hooks/usePrefersReducedMotion";
import { useScrollTrigger, type ScrollTriggerSetup } from "@hooks/useScrollTrigger";
import { trackClick } from "@/lib/analytics";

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
 * Projects shows featured work as cards (GSAP-driven staggered entrances and
 * a 3D perspective tilt on hover), followed by a compact list of other work.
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
            Things I&apos;ve built
          </h2>
          <p className="mt-4 text-base text-slate-300">
            I build best when a problem genuinely bothers me. These are the projects where that was definitely the case.
          </p>
        </div>

        {/* ── Featured project cards ── */}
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
                  {project.video ? (
                    <DemoVideo
                      src={project.video.src}
                      poster={project.video.poster}
                      label={`${project.title} demo`}
                      className="absolute inset-0 h-full w-full object-cover object-left-top"
                    />
                  ) : project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : project.doodle ? (
                    /* ── Character doodle for work that has nothing public to show ── */
                    <div className="project-doodle flex h-full w-full items-center justify-center">
                      <div className="relative h-32 w-32 sm:h-40 sm:w-40">
                        <div className="doodle-bubble absolute inset-[-8%] rounded-full" />
                        <Image
                          src={project.doodle}
                          alt=""
                          fill
                          sizes="10rem"
                          className="object-contain"
                          unoptimized
                        />
                      </div>
                    </div>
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
                    <p className="project-area text-sm font-medium text-[var(--nav-hover-color)]">
                      {project.area}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-slate-100">
                      {project.title}
                    </h3>
                    {project.status ? (
                      <p className="project-status mt-0.5 text-xs text-slate-400">{project.status}</p>
                    ) : null}
                    <p className="mt-3 text-sm text-slate-300">
                      {project.description}
                    </p>
                  </div>
                  <ul className="project-highlights space-y-2 text-sm text-slate-200">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-[0.45rem] inline-block h-1 w-1 flex-shrink-0 rounded-full bg-[var(--nav-hover-color)]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wide text-slate-200/80" aria-label="Tools">
                    {project.tools.map((tool) => (
                      <li
                        key={tool}
                        className="project-tool rounded-full border border-white/10 bg-slate-950/40 px-3 py-1"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-3">
                    {project.writeup ? (
                      <Link
                        href={`/projects/${project.writeup}`}
                        {...trackClick("Write-up open", { project: project.title })}
                        className="project-writeup rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold text-slate-100 transition hover:border-[var(--nav-hover-color)] hover:text-[var(--nav-hover-color)]"
                      >
                        Read the write-up
                      </Link>
                    ) : null}
                    {project.github ? (
                      <a
                        href={project.github}
                        {...trackClick("Project link", { project: project.title, link: "github" })}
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
                        {...trackClick("Project link", { project: project.title, link: "live" })}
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

        {/* ── Other work: a plain list, not more cards ── */}
        <div className="other-work mt-6 md:mt-10">
          <h3 className="text-xl font-semibold text-slate-50 sm:text-2xl">Other work</h3>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Smaller projects, hackathons and things I built to learn something.
          </p>
          <ul className="mt-6 grid gap-x-12 md:grid-cols-2">
            {otherWork.map((item) => (
              <li key={item.title} className="other-work-item border-t border-white/10 py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h4 className="text-base font-semibold text-slate-100">{item.title}</h4>
                  <div className="flex gap-4 text-xs font-semibold">
                    {item.github ? (
                      <a
                        href={item.github}
                        {...trackClick("Project link", { project: item.title, link: "github" })}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${item.title} on GitHub`}
                        className="text-[var(--nav-hover-color)] transition hover:text-slate-100"
                      >
                        GitHub ↗
                      </a>
                    ) : null}
                    {item.live ? (
                      <a
                        href={item.live}
                        {...trackClick("Project link", { project: item.title, link: "live" })}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${item.title} live site`}
                        className="text-[var(--nav-hover-color)] transition hover:text-slate-100"
                      >
                        Live ↗
                      </a>
                    ) : null}
                  </div>
                </div>
                <p className="mt-1.5 text-sm text-slate-300">{item.note}</p>
                <p className="other-work-tools mt-2 text-xs text-slate-400">{item.tools.join(", ")}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
