"use client";

import type { JSX } from "react";
import { useCallback, useState } from "react";
import { TONE_LABELS, experienceEntries } from "@content/portfolio";

/**
 * Experience: a timeline of roles. Each row shows the year, role and one-line
 * result; opening it shows the dates, context, every bullet and the stack.
 * The most recent role starts open. The dot colors follow the legend above.
 */
export default function Experience(): JSX.Element {
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set([experienceEntries[0]?.id ?? ""]));

  const toggle = useCallback((id: string) => {
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return (
    <section id="experience" className="section wrap">
      <h2 className="section-title">Experience</h2>
      <ul className="legend" aria-label="What the colors mean">
        {Object.entries(TONE_LABELS).map(([tone, label]) => (
          <li key={tone} className={`t-${tone}`}>
            <span className="tone-dot" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>

      <ol className="timeline">
        {experienceEntries.map((entry) => {
          const isOpen = open.has(entry.id);
          const panelId = `xp-panel-${entry.id}`;
          return (
            <li key={entry.id} className={`xp t-${entry.tone}${isOpen ? " is-open" : ""}`}>
              <span className="xp-rail" aria-hidden="true">
                <span className="xp-dot" />
              </span>
              <div className="xp-card">
              <button
                type="button"
                className="xp-head"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(entry.id)}
              >
                <span className="xp-year">{entry.year}</span>
                <span className="xp-main">
                  <span className="xp-role">{entry.role}</span>
                  <span className="xp-org">{entry.organization}</span>
                </span>
                <span className="xp-summary">{entry.summary}</span>
                <span className="xp-toggle" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              <div id={panelId} className="xp-panel" hidden={!isOpen}>
                <p className="xp-period">{entry.period}</p>
                {entry.context ? <p className="xp-context">{entry.context}</p> : null}
                <ul className="xp-bullets">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <p className="xp-stack">{entry.stack}</p>
              </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
