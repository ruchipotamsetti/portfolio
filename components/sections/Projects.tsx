import Image from "next/image";
import type { JSX } from "react";
import DemoVideo from "@components/ui/DemoVideo";
import { projects, smallerProjects, type Project } from "@content/portfolio";
import { trackClick } from "@/lib/analytics";
import Link from "next/link";

function ProjectLink({ project, link }: { readonly project: Project; readonly link: Project["links"][number] }): JSX.Element {
  if (link.href.startsWith("/")) {
    return (
      <Link href={link.href} {...trackClick("Write-up open", { project: project.title })}>
        {link.label}
      </Link>
    );
  }
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noreferrer"
      {...trackClick("Project link", { project: project.title, link: link.kind })}
    >
      {link.label}
    </a>
  );
}

function Work({ project }: { readonly project: Project }): JSX.Element {
  const { picture } = project;
  const main = project.links[0];
  const media = picture.video ? (
    <DemoVideo src={picture.video} poster={picture.src} label={picture.alt} />
  ) : (
    <Image src={picture.src} alt={picture.alt} width={1080} height={picture.height} sizes="(max-width: 820px) 100vw, 30vw" />
  );
  return (
    <article className="work">
      {main.href.startsWith("/") ? (
        <Link className="shot" href={main.href} style={{ aspectRatio: `1080 / ${picture.height}` }}>
          {media}
        </Link>
      ) : (
        <a
          className="shot"
          href={main.href}
          target="_blank"
          rel="noreferrer"
          style={{ aspectRatio: `1080 / ${picture.height}` }}
          {...trackClick("Project link", { project: project.title, link: "picture" })}
        >
          {media}
        </a>
      )}
      <header>
        <h2>{project.title}</h2>
        <span>{project.kind}</span>
      </header>
      <p>{project.description}</p>
      <ul>
        {project.facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
      <p className="quiet made">Made with {project.tools.join(", ")}</p>
      <p className="links">
        {project.links.map((link) => (
          <ProjectLink key={link.href} project={project} link={link} />
        ))}
      </p>
    </article>
  );
}

/** Two columns of work, each with its picture, a few facts and its links. */
export default function Projects(): JSX.Element {
  return (
    <>
      <h1 className="sr-only">Projects</h1>
      <div className="wall">
        {[0, 1].map((column) => (
          <div key={column}>
            {projects
              .filter((_, i) => i % 2 === column)
              .map((project) => (
                <Work key={project.title} project={project} />
              ))}
          </div>
        ))}
      </div>
      <section className="smaller">
        <h2 className="script-small">Smaller things</h2>
        <div>
          {smallerProjects.map((project) => (
            <div key={project.title}>
              <h3>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  {...trackClick("Project link", { project: project.title, link: "smaller" })}
                >
                  {project.title}
                </a>
              </h3>
              <p>{project.note}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
