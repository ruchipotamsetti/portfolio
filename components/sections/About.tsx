"use client";

import Link from "next/link";
import type { JSX } from "react";
import PondCanvas from "@components/pond/PondCanvas";
import { habits, path } from "@content/portfolio";

/** Who Ruchita is as an engineer, where she has worked, how she works, and one lily that closes and opens when pressed. */
export default function About(): JSX.Element {
  return (
    <div className="column about">
      <div>
        <h1 className="script">Hello</h1>
        <p className="lead">I am a software engineer, and the Technical Lead at Intersect Healthcare.</p>
        <p>
          We make software for looking after patients at home. One thing I built there is an API that links each
          monitoring device to the right patient, so every reading goes to the right person.
        </p>
        <p>
          I started on the frontend. At Ness, I rebuilt Pearson Test Prep, where people practice for IT, nursing and
          health exams. Then I did my master&rsquo;s in computer science at the University of Florida, and built tools
          there for researchers who study tissue.
        </p>
        <p>
          So I have worked on both sides, and I like seeing a thing through, from the data underneath to the screen
          someone uses. I build things for myself too, like <Link href="/projects/jobyoink">JobYoink</Link>, which
          copies a job post in one click, and{" "}
          <a href="https://my-bean-journal.vercel.app/" target="_blank" rel="noreferrer">
            Bean Journal
          </a>
          , which suggests coffee drinks I can make with what I already have.
        </p>
        <p>When I am not working, I make art and binge-watch crime series.</p>
      </div>
      <section className="path">
        <h2 className="script-small">Work so far</h2>
        <ul>
          {path.map((stop) => (
            <li key={stop.role + stop.when}>
              <span>
                {stop.role}, {stop.place}
              </span>
              <span className="quiet">{stop.when}</span>
            </li>
          ))}
        </ul>
        <Link className="resume" href="/experience">
          What I built at each one
        </Link>
      </section>
      <h2 className="script-small">Habits</h2>
      <section className="habits">
        {habits.map((habit) => (
          <div key={habit.title}>
            <h3>{habit.title}</h3>
            <p>{habit.body}</p>
          </div>
        ))}
      </section>
      <PondCanvas
        className="bloom"
        label="A painted water lily on its leaf. Press it to close or open it."
        scene={(engine) => ({
          ...engine.STAGE(1),
          w: 496,
          h: 344,
          lt: 2.4,
          pads: [[248, 208, 236, 2.5]],
          lilies: [[242, 192, 164, 1, -0.05, 0.1]],
        })}
        still={() => "/pond/lily-3.webp"}
        detail={1.3}
      />
    </div>
  );
}
