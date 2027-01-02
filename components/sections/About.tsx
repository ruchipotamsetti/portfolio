"use client";

import type { JSX } from "react";
import PondCanvas from "@components/pond/PondCanvas";
import { habits } from "@content/portfolio";

/** Who Ruchita is, how she works, and one lily that closes and opens when pressed. */
export default function About(): JSX.Element {
  return (
    <div className="column about">
      <div>
        <h1 className="script">Hello</h1>
        <p className="lead">I write software, and I care how it looks and feels.</p>
        <p>Away from the screen I paint and draw, watch a lot of movies, and follow crime shows to the last clue.</p>
        <p>
          Sometimes it all ends up in one place. I made{" "}
          <a href="https://ruchipotamsetti.github.io/midnight-sale/" target="_blank" rel="noreferrer">
            The Midnight Sale
          </a>
          , a small clay film about a mouse who sells milk by candlelight, and{" "}
          <a href="https://yearendnotes.vercel.app/" target="_blank" rel="noreferrer">
            Year End Notes
          </a>
          , a jar your friends fill with notes for the new year.
        </p>
      </div>
      <section className="habits" aria-label="How I work">
        {habits.map((habit) => (
          <div key={habit.title}>
            <h2>{habit.title}</h2>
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
