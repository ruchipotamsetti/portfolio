import type { JSX, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import DemoVideo from "@components/ui/DemoVideo";
import { otherWork, projectsData } from "@content/portfolio";
import type { ProjectSummary } from "@content/portfolio";
import { trackClick } from "@/lib/analytics";

const iconProps = {
  "aria-hidden": true,
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const DocIcon = (): JSX.Element => (
  <svg {...iconProps}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5" />
    <path d="M9 13h6M9 17h4" />
  </svg>
);
export const CodeIcon = (): JSX.Element => (
  <svg {...iconProps}>
    <path d="m8 8-4 4 4 4" />
    <path d="m16 8 4 4-4 4" />
  </svg>
);
export const PlayIcon = (): JSX.Element => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="9" />
    <path d="m10 8.5 5 3.5-5 3.5z" />
  </svg>
);
export const StoreIcon = (): JSX.Element => (
  <svg {...iconProps}>
    <path d="M4 8h16l-1.5 11a2 2 0 0 1-2 1.7h-9a2 2 0 0 1-2-1.7z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);
export const OutIcon = (): JSX.Element => (
  <svg {...iconProps} width={14} height={14}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

/** The picture inside a card's frame: demo video, screenshot or nothing. */
function CardMedia({ project }: { readonly project: ProjectSummary }): ReactNode {
  if (project.video) {
    return (
      <DemoVideo
        src={project.video.src}
        poster={project.video.poster}
        label={`${project.title} demo`}
        className={project.video.centered ? "pframe-media pframe-media-top" : "pframe-media pframe-media-top-left"}
      />
    );
  }
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.title} screenshot`}
        fill
        sizes="(min-width: 680px) 540px, 100vw"
        className="pframe-media"
      />
    );
  }
  return null;
}

function ProjectCard({ project }: { readonly project: ProjectSummary }): JSX.Element {
  const area = project.status ? `${project.area}, ${project.status}` : project.area;
  return (
    <article className={`pcard t-${project.tone}`}>
      <div className="pframe">
        <CardMedia project={project} />
        {project.live && !project.writeup && !project.video ? (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="pover"
            {...trackClick("Project link", { project: project.title, link: "live" })}
          >
            Open live site
            <OutIcon />
          </a>
        ) : null}
      </div>
      <div className="pbody">
        <p className="parea">{area}</p>
        <h3 className="ptitle">{project.title}</h3>
        <ul className="ptags" aria-label="Built with">
          {project.tools.map((tool) => (
            <li key={tool} className="ptag">
              {tool}
            </li>
          ))}
        </ul>
        <p className="pdesc">{project.description}</p>
        <ul className="phighlights">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="pactions">
          {project.writeup ? (
            <Link
              href={`/projects/${project.writeup}`}
              className="pbtn pbtn-dark"
              {...trackClick("Write-up open", { project: project.title })}
            >
              <DocIcon />
              Read the write-up
            </Link>
          ) : project.live && project.liveLabel ? (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="pbtn pbtn-dark"
              {...trackClick("Project link", { project: project.title, link: "live" })}
            >
              <PlayIcon />
              {project.liveLabel}
              <OutIcon />
            </a>
          ) : null}
          {project.store ? (
            <a
              href={project.store}
              target="_blank"
              rel="noreferrer"
              className="pbtn pbtn-line"
              {...trackClick("Project link", { project: project.title, link: "store" })}
            >
              <StoreIcon />
              Chrome Web Store
              <OutIcon />
            </a>
          ) : null}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="pbtn pbtn-line"
              {...trackClick("Project link", { project: project.title, link: "github" })}
            >
              <CodeIcon />
              Code on GitHub
              <OutIcon />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/**
 * Projects: four featured cards, one per kind of work, each in its palette
 * tint, then a plain list of smaller projects.
 */
export default function Projects(): JSX.Element {
  return (
    <section id="projects" className="section wrap">
      <h2 className="section-title">Things I&apos;ve built</h2>
      <p className="section-lead">
        I build best when a problem genuinely bothers me. These are the projects where that was definitely the case.
      </p>

      <div className="proj-grid">
        {projectsData.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

      <h3 className="subsection-title">Other work</h3>
      <ul className="other-work">
        {otherWork.map((item) => (
          <li key={item.title} className={`other-item t-${item.tone}`}>
            <div className="other-text">
              <p className="other-title">
                <span className="tone-dot" aria-hidden="true" />
                {item.title}
              </p>
              <p className="other-note">{item.note}</p>
            </div>
            <div className="other-links">
              {item.github ? (
                <a
                  href={item.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${item.title} on GitHub`}
                  {...trackClick("Project link", { project: item.title, link: "github" })}
                >
                  GitHub
                </a>
              ) : null}
              {item.live ? (
                <a
                  href={item.live}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${item.title} live site`}
                  {...trackClick("Project link", { project: item.title, link: "live" })}
                >
                  Live
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
