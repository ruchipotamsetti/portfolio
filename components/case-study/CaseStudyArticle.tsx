"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { JSX, ReactNode } from "react";
import DemoVideo from "@components/ui/DemoVideo";
import type { Block, CaseStudy, CaseStudySection } from "@content/caseStudies";
import { trackClick } from "@/lib/analytics";

/** Renders `backtick` spans as inline code; everything else as plain text. */
function withCode(text: string): ReactNode[] {
  return text.split("`").map((part, i) =>
    i % 2 === 1 ? (
      <code key={i} className="cs-code-inline">
        {part}
      </code>
    ) : (
      part
    ),
  );
}

function renderBlock(block: Block, key: number): JSX.Element {
  switch (block.kind) {
    case "p":
      return (
        <p key={key} className="cs-p">
          {withCode(block.text)}
        </p>
      );
    case "list":
      return (
        <ul key={key} className="cs-list">
          {block.items.map((item) => (
            <li key={item}>{withCode(item)}</li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol key={key} className="cs-steps">
          {block.items.map((item) => (
            <li key={item}>{withCode(item)}</li>
          ))}
        </ol>
      );
    case "flow":
      return (
        <ol key={key} className="cs-flow" aria-label="How data moves through the system">
          {block.nodes.map((node) => (
            <li key={node.name} className="cs-flow-node">
              <span className="cs-flow-name">{node.name}</span>
              <span className="cs-flow-detail">{withCode(node.detail)}</span>
            </li>
          ))}
        </ol>
      );
    case "decisions":
      return (
        <div key={key} className="cs-decisions">
          {block.items.map((item) => (
            <div key={item.title} className="cs-decision">
              <h3>{item.title}</h3>
              <p>
                <strong>Why.</strong> {withCode(item.why)}
              </p>
              <p>
                <strong>Trade-off.</strong> {withCode(item.tradeoff)}
              </p>
            </div>
          ))}
        </div>
      );
    case "table":
      return (
        <figure key={key} className="cs-table-wrap">
          <div className="overflow-x-auto">
            <table className="cs-table">
              <thead>
                <tr>
                  {block.head.map((cell) => (
                    <th key={cell} scope="col">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row.join("|")}>
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th key={i} scope="row">
                          {withCode(cell)}
                        </th>
                      ) : (
                        <td key={i}>{withCode(cell)}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption ? <figcaption>{withCode(block.caption)}</figcaption> : null}
        </figure>
      );
    case "code":
      return (
        <pre key={key} className="cs-pre">
          <code>{block.text}</code>
        </pre>
      );
  }
}

interface CaseStudyArticleProps {
  readonly study: CaseStudy;
  readonly next?: CaseStudy;
}

type View = "article" | "slides";

function SectionHeading({ section, doodle }: { section: CaseStudySection; doodle?: string }): JSX.Element {
  if (!doodle) return <h2>{section.heading}</h2>;
  return (
    <div className="flex items-center gap-4">
      <div className="relative h-16 w-16 flex-shrink-0 sm:h-20 sm:w-20">
        <div className="doodle-bubble absolute inset-[-6%] rounded-full" />
        <Image src={doodle} alt="" fill sizes="5rem" className="object-contain" unoptimized />
      </div>
      <h2>{section.heading}</h2>
    </div>
  );
}

/**
 * CaseStudyArticle is the long-form page for one project. Readers can switch
 * between a scrolling article and a slides view where each section is one slide
 * (buttons, arrow keys or swipe). The choice is kept in the URL as ?view=slides
 * so a slides link can be shared. The character appears once, at the end.
 */
export default function CaseStudyArticle({ study, next }: CaseStudyArticleProps): JSX.Element {
  const lastSection = study.sections.length - 1;

  const [view, setView] = useState<View>("article");
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const hasMoved = useRef(false);
  const [moreBelow, setMoreBelow] = useState(false);

  /* Desktop slides have a fixed height; show a hint when a slide scrolls. */
  const checkOverflow = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    setMoreBelow(el.scrollHeight - el.scrollTop - el.clientHeight > 8);
  }, []);

  /* Slide 0 is an overview; then one slide per section. */
  const slideCount = study.sections.length + 1;
  const lastSlide = slideCount - 1;

  /* Open in slides view when the link says so. */
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("view") === "slides") setView("slides");
  }, []);

  const changeView = useCallback((nextView: View) => {
    setView(nextView);
    const url = new URL(window.location.href);
    if (nextView === "slides") url.searchParams.set("view", "slides");
    else url.searchParams.delete("view");
    window.history.replaceState(null, "", url.toString());
  }, []);

  const goTo = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(lastSlide, target));
      if (clamped === index) return;
      setDirection(clamped > index ? 1 : -1);
      setIndex(clamped);
      hasMoved.current = true;
    },
    [index, lastSlide],
  );

  /* After moving, start the new slide at its top and keep the deck in view. */
  useEffect(() => {
    if (view !== "slides" || !hasMoved.current) return;
    viewportRef.current?.scrollTo({ top: 0 });
    const deck = deckRef.current;
    if (deck && deck.getBoundingClientRect().top < 0) {
      deck.scrollIntoView({ block: "start" });
    }
  }, [index, view]);

  useEffect(() => {
    if (view !== "slides") return undefined;
    const raf = window.requestAnimationFrame(checkOverflow);
    window.addEventListener("resize", checkOverflow);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", checkOverflow);
    };
  }, [view, index, checkOverflow]);

  /* Arrow keys move between slides while the slides view is showing. */
  useEffect(() => {
    if (view !== "slides") return undefined;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(index + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(index - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view, index, goTo]);

  const onTouchStart = useCallback((event: React.TouchEvent) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const onTouchEnd = useCallback(
    (event: React.TouchEvent) => {
      const start = touchStart.current;
      touchStart.current = null;
      if (!start) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      /* A clear sideways swipe only, so scrolling up and down still works. */
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) goTo(index + (dx < 0 ? 1 : -1));
    },
    [goTo, index],
  );

  const slideLabel = (i: number) => (i === 0 ? "Overview" : study.sections[i - 1].heading);

  return (
    <main className="case-study mx-auto w-full max-w-3xl px-6 pb-20 pt-8 md:pt-12">
      <Link href="/#projects" className="cs-back">
        Back to all projects
      </Link>

      <header className="mt-8">
        <p className="cs-area">{study.area}</p>
        <h1 className="cs-title">{study.title}</h1>
        <p className="cs-summary">{study.summary}</p>

        <dl className="cs-facts">
          {study.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
          <div>
            <dt>Stack</dt>
            <dd>{study.tools.join(", ")}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-3">
            {study.github ? (
              <a
                href={study.github}
                target="_blank"
                rel="noreferrer"
                className="cs-button"
                {...trackClick("Project link", { project: study.title, link: "github", location: "write-up" })}
              >
                Code on GitHub ↗
              </a>
            ) : null}
            {study.live ? (
              <a
                href={study.live}
                target="_blank"
                rel="noreferrer"
                className="cs-button"
                {...trackClick("Project link", { project: study.title, link: "live", location: "write-up" })}
              >
                {study.liveLabel ?? "Try it live"} ↗
              </a>
            ) : null}
          </div>

          <div className="cs-view-toggle" role="group" aria-label="How to view this write-up">
            <button type="button" aria-pressed={view === "article"} onClick={() => changeView("article")}>
              Article
            </button>
            <button
              type="button"
              aria-pressed={view === "slides"}
              onClick={() => changeView("slides")}
              {...trackClick("Slides view", { project: study.title })}
            >
              Slides
            </button>
          </div>
        </div>
      </header>

      {view === "article" ? (
        <>
          <figure className="cs-media">
            {study.media.video ? (
              <DemoVideo
                src={study.media.video}
                poster={study.media.src}
                label={study.media.alt}
                controls
                className="block h-auto w-full"
              />
            ) : (
              <Image
                src={study.media.src}
                alt={study.media.alt}
                width={study.media.width}
                height={study.media.height}
                sizes="(min-width: 768px) 48rem, 100vw"
                priority
                className="h-auto w-full"
              />
            )}
          </figure>

          <nav className="cs-toc" aria-label="On this page">
            <p>On this page</p>
            <ul>
              {study.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.heading}</a>
                </li>
              ))}
            </ul>
          </nav>

          {study.sections.map((section, i) => (
            <section key={section.id} id={section.id} className="cs-section">
              <SectionHeading section={section} doodle={i === lastSection ? study.closingDoodle : undefined} />
              {section.blocks.map((block, b) => renderBlock(block, b))}
            </section>
          ))}
        </>
      ) : (
        <div
          ref={deckRef}
          className="cs-deck"
          role="region"
          aria-roledescription="carousel"
          aria-label={`${study.title} slides`}
        >
          <div className="relative">
          <div
            ref={viewportRef}
            className="cs-deck-viewport"
           
            onScroll={checkOverflow}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div
              key={index}
              className={`cs-slide ${direction > 0 ? "cs-slide--forward" : "cs-slide--back"}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slideCount}: ${slideLabel(index)}`}
            >
              {index === 0 ? (
                <div className="cs-section !mt-0">
                  <h2>Overview</h2>
                  <figure className="cs-media !mt-4">
                    {study.media.video ? (
                      <DemoVideo
                        src={study.media.video}
                        poster={study.media.src}
                        label={study.media.alt}
                        controls
                        className="block h-auto max-h-[46vh] w-full object-contain"
                      />
                    ) : (
                      <Image
                        src={study.media.src}
                        alt={study.media.alt}
                        width={study.media.width}
                        height={study.media.height}
                        sizes="(min-width: 1024px) 60rem, 100vw"
                        priority
                        className="h-auto max-h-[46vh] w-full object-contain"
                      />
                    )}
                  </figure>
                  <p className="cs-p">In these slides:</p>
                  <ul className="cs-deck-contents">
                    {study.sections.map((section, i) => (
                      <li key={section.id}>
                        <button type="button" onClick={() => goTo(i + 1)}>
                          {section.heading}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="cs-section !mt-0">
                  <SectionHeading
                    section={study.sections[index - 1]}
                    doodle={index - 1 === lastSection ? study.closingDoodle : undefined}
                  />
                  {study.sections[index - 1].blocks.map((block, b) => renderBlock(block, b))}
                </div>
              )}
            </div>
          </div>
          {moreBelow ? (
            <div className="cs-deck-more" aria-hidden="true">
              <span>Scroll for more</span>
            </div>
          ) : null}
          </div>

          <div className="cs-deck-controls">
            <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0}>
              Previous
            </button>
            <p className="cs-deck-count" aria-live="polite">
              {index + 1} of {slideCount}
              <span className="cs-deck-current">{slideLabel(index)}</span>
            </p>
            <button type="button" onClick={() => goTo(index + 1)} disabled={index === lastSlide}>
              Next
            </button>
          </div>

          <div className="cs-deck-dots" role="group" aria-label="Go to slide">
            {Array.from({ length: slideCount }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}: ${slideLabel(i)}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <p className="cs-deck-hint">Use the arrow keys, or swipe on a phone.</p>
        </div>
      )}

      <footer className="cs-end">
        <Link href="/#projects" className="cs-button">
          Back to all projects
        </Link>
        {next ? (
          <Link href={`/projects/${next.slug}`} className="cs-button">
            Read about {next.title}
          </Link>
        ) : null}
      </footer>
    </main>
  );
}
