import Link from "next/link";
import type { JSX } from "react";
import { intro, resume, socials } from "@content/portfolio";
import { trackClick } from "@/lib/analytics";

/** Name, one line about Ruchita, and where to find her. The same on every page. */
export default function Intro({ home = false }: { readonly home?: boolean }): JSX.Element {
  return (
    <div className="intro">
      {home ? (
        <h1 className="name">{intro.name}</h1>
      ) : (
        <Link href="/" className="name">
          {intro.name}
        </Link>
      )}
      <p>{intro.line}</p>
      <p>
        Say hi:{" "}
        {socials.map((social, i) => (
          <span key={social.label}>
            {i > 0 ? ", " : null}
            <a
              href={social.href}
              {...(social.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              {...trackClick("Social link", { site: social.label.toLowerCase(), location: "intro" })}
            >
              {social.label}
            </a>
          </span>
        ))}
        ,{" "}
        <a href={resume} download {...trackClick("Resume download", { location: "intro" })}>
          Resume
        </a>
      </p>
    </div>
  );
}
