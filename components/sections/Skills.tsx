import type { JSX } from "react";
import { skillCategories } from "@content/portfolio";

/**
 * Skills: five tinted tiles. Each tint matches the kind of work it supports,
 * the same colors used by the projects and experience above.
 */
export default function Skills(): JSX.Element {
  return (
    <section id="skills" className="section wrap">
      <h2 className="section-title">Tools I build with</h2>
      <p className="section-lead">Everything here shows up in a job or a project on this page.</p>
      <div className="tiles">
        {skillCategories.map((category) => (
          <div key={category.label} className={`tile t-${category.tone}`}>
            <h3>{category.label}</h3>
            <ul className="chips">
              {category.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
