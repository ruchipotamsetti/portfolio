"use client";

import Image from "next/image";
import type { JSX } from "react";
import { useState } from "react";
import { jobs, resume, schools } from "@content/portfolio";
import { trackClick } from "@/lib/analytics";

/** One lily, opening a little more with each job. Newest first, so the bud is at the bottom. */
export default function Experience(): JSX.Element {
  const [open, setOpen] = useState<string | null>(jobs[0].id);

  return (
    <div className="column">
      <div>
        <h1 className="script">My work so far</h1>
        <p>Newest first. The lily opens a little more with each job.</p>
      </div>
      {jobs.map((job, i) => {
        const isOpen = open === job.id;
        return (
          <article className="job" key={job.id}>
            <Image src={`/pond/lily-${jobs.length - 1 - i}.webp`} alt="" width={248} height={172} />
            <div>
              <h2>{job.organization}</h2>
              <p className="quiet">{job.when}</p>
              <p>{job.about}</p>
              <div id={`job-${job.id}`} hidden={!isOpen}>
                <ul>
                  {job.built.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>Made with {job.tools.join(", ")}</p>
              </div>
              <button
                type="button"
                className="plain-button text-link"
                aria-expanded={isOpen}
                aria-controls={`job-${job.id}`}
                aria-label={`${isOpen ? "Close" : "What I built there"}, ${job.organization}, ${job.when}`}
                onClick={() => setOpen(isOpen ? null : job.id)}
              >
                {isOpen ? "Close" : "What I built there"}
              </button>
            </div>
          </article>
        );
      })}
      <section>
        <h2 className="script-small">Schools</h2>
        {schools.map((school) => (
          <p key={school}>{school}</p>
        ))}
        <a className="resume" href={resume} download {...trackClick("Resume download", { location: "experience" })}>
          Download my resume
        </a>
      </section>
    </div>
  );
}
