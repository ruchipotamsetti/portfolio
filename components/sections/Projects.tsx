"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useState, type CSSProperties, type JSX, type ReactNode } from "react";
import { projects, smallerProjects, type Project } from "@content/portfolio";
import { trackClick } from "@/lib/analytics";

interface ProjectLinkProps {
  readonly project: Project;
  readonly link: Project["links"][number];
  /** The picture repeats the first link, so the keyboard skips it. */
  readonly picture?: boolean;
  readonly children: ReactNode;
}

function ProjectLink({ project, link, picture = false, children }: ProjectLinkProps): JSX.Element {
  const shared = { className: picture ? "panel-shot" : undefined, tabIndex: picture ? -1 : undefined };
  if (link.href.startsWith("/")) {
    return (
      <Link href={link.href} {...shared} {...trackClick("Write-up open", { project: project.title })}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noreferrer"
      {...shared}
      {...trackClick("Project link", { project: project.title, link: picture ? "picture" : link.kind })}
    >
      {children}
    </a>
  );
}

/**
 * A painted folding screen: one pond runs across every panel, and one panel is
 * open at a time. Pointing, tapping or tabbing to a panel opens it. On narrow
 * screens the panels stack. Sizes and the painting are in globals.css.
 */
export default function Projects(): JSX.Element {
  const [open, setOpen] = useState(0);

  return (
    <>
      <h1 className="sr-only">Projects</h1>
      <div className="screen">
        <div className="panels">
          {projects.map((project, i) => {
            const { title, line, links, picture } = project;
            return (
              <section
                key={title}
                className={i === open ? "panel is-open" : "panel"}
                aria-label={title}
                /* Where the panel sits, so its piece of the painting lines up with the others */
                style={{ "--before": i, "--past-open": i > open ? 1 : 0 } as CSSProperties}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setOpen(i);
                }}
              >
                <button
                  type="button"
                  className="panel-name"
                  aria-expanded={i === open}
                  aria-controls={`panel-${i}`}
                  onClick={() => setOpen(i)}
                  onFocus={() => setOpen(i)}
                >
                  <span>{title}</span>
                </button>
                <div id={`panel-${i}`} className="panel-inside">
                  <ProjectLink project={project} link={links[0]} picture>
                    <Image
                      src={picture.src}
                      alt={picture.alt}
                      width={picture.width}
                      height={picture.height}
                      sizes="(max-width: 820px) 92vw, 420px"
                      style={{ objectPosition: picture.focus }}
                    />
                  </ProjectLink>
                  <div>
                    <h2>{title}</h2>
                    <p>{line}</p>
                    <p className="links">
                      {links.map((link) => (
                        <ProjectLink key={link.href} project={project} link={link}>
                          {link.label}
                        </ProjectLink>
                      ))}
                    </p>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
      <p className="smaller">
        Smaller things:{" "}
        {smallerProjects.map((project, i) => (
          <Fragment key={project.title}>
            {i > 0 && ", and "}
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              {...trackClick("Project link", { project: project.title, link: "smaller" })}
            >
              {project.title}
            </a>
            , {project.note}
          </Fragment>
        ))}
        .
      </p>
    </>
  );
}
