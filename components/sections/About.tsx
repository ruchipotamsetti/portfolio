import type { JSX } from "react";
import Image from "next/image";
import { certifications, educationEntries, workHabits } from "@content/portfolio";

/**
 * About: how Ruchita works, each habit backed by something she did, then education.
 */
export default function About(): JSX.Element {
  return (
    <section id="about" className="section wrap">
      <h2 className="section-title">How I work</h2>
      <div className="habits">
        {workHabits.map((habit) => (
          <div key={habit.title} className="habit">
            <div className={`bubble habit-bubble t-${habit.tone}`} aria-hidden="true">
              <Image src={habit.doodle} alt="" width={76} height={76} unoptimized />
            </div>
            <h3>{habit.title}</h3>
            <p>{habit.body}</p>
          </div>
        ))}
      </div>

      <h3 className="subsection-title">Education</h3>
      <div className="education">
        {educationEntries.map((entry) => (
          <div key={entry.degree} className={`edu t-${entry.tone}`}>
            <p className="edu-degree">{entry.degree}</p>
            <p className="edu-meta">
              {entry.school}, {entry.period}, {entry.detail}
            </p>
          </div>
        ))}
      </div>
      {certifications.length > 0 ? (
        <p className="certs">Certified: {certifications.join(", ")}</p>
      ) : null}
    </section>
  );
}
