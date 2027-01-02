import Link from "next/link";
import type { JSX, ReactNode } from "react";
import Intro from "@components/layout/Intro";
import ThemeSwitch from "@components/ui/ThemeSwitch";
import { sections } from "@content/portfolio";

interface PageFrameProps {
  /** Path of the section this page belongs to, for example "/projects". */
  readonly current: string;
  readonly children: ReactNode;
}

/** Every page except home: name and menu on the left, the page on the right. */
export default function PageFrame({ current, children }: PageFrameProps): JSX.Element {
  return (
    <div className="page">
      <header className="side">
        <Intro />
        <nav className="nav" aria-label="Sections">
          {sections.map((section) => (
            <Link key={section.href} href={section.href} aria-current={section.href === current ? "page" : undefined}>
              <b>{section.name}</b>
              <i>{section.note}</i>
            </Link>
          ))}
        </nav>
        <div className="foot">
          <ThemeSwitch />
        </div>
      </header>
      <main id="main" className="main">
        {children}
      </main>
    </div>
  );
}
