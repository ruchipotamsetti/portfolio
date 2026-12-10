import Image from "next/image";
import type { JSX } from "react";
import { workHabits } from "@content/portfolio";

/**
 * Approach ("How I work") lists three working habits, each backed by something
 * Ruchita actually did, and pairs each one with a pose of her character.
 * Plain rows rather than cards, and no scroll animation: the doodles carry the
 * personality here.
 */
export default function Approach(): JSX.Element {
  return (
    <section id="approach" className="relative px-4 pb-16 pt-12 sm:px-6 md:pb-32 md:pt-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="approach-title text-3xl font-semibold text-slate-50 sm:text-4xl">How I work</h2>

        <ul className="mt-8 space-y-10 md:mt-12 md:space-y-12">
          {workHabits.map((habit) => (
            <li key={habit.title} className="approach-item flex items-start gap-5 sm:gap-8">
              <div className="relative mt-1 h-20 w-20 flex-shrink-0 sm:h-28 sm:w-28">
                <div className="doodle-bubble absolute inset-[-6%] rounded-full" />
                <Image
                  src={habit.doodle}
                  alt=""
                  fill
                  sizes="7rem"
                  className="object-contain"
                  unoptimized
                />
              </div>
              <div className="max-w-2xl">
                <h3 className="text-lg font-semibold text-slate-50 sm:text-xl">{habit.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-300">{habit.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
