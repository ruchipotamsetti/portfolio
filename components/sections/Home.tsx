"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { JSX } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import Intro from "@components/layout/Intro";
import PondCanvas from "@components/pond/PondCanvas";
import type { Pond } from "@components/pond/lilyPond";
import { useWaterSound } from "@components/pond/useWaterSound";
import ThemeSwitch from "@components/ui/ThemeSwitch";
import { sections } from "@content/portfolio";

/**
 * Home: the name, the menu and a painted lily pond. Each menu item belongs to
 * one of the biggest lilies. Pointing at the word opens its lily, and
 * pointing at the lily lights up its word.
 */
export default function Home(): JSX.Element {
  const router = useRouter();
  const pond = useRef<Pond | null>(null);
  /** Which lily belongs to which menu item, and how open each one rests. */
  const pairs = useRef<{ order: number[]; rest: number[] }>({ order: [], rest: [] });
  const [lit, setLit] = useState(-1);
  const sound = useWaterSound();

  /* The old one-page site used /#projects and so on. Send those links to the new pages. */
  useEffect(() => {
    const section = sections.find((s) => s.href === `/${window.location.hash.slice(1)}`);
    if (section) router.replace(section.href);
  }, [router]);

  const onReady = useCallback((ready: Pond) => {
    const lilies = ready.groups.filter((group) => group.lily);
    pairs.current = {
      rest: lilies.map((lily) => lily.to),
      order: lilies
        .map((_, i) => i)
        .sort((a, b) => lilies[b].r - lilies[a].r)
        .slice(0, sections.length),
    };
  }, []);

  const point = (item: number) => {
    setLit(item);
    const water = pond.current;
    if (!water) return;
    const { order, rest } = pairs.current;
    const pick = item < 0 ? -1 : order[item];
    rest.forEach((open, i) => water.bloom(i, pick < 0 ? open : i === pick ? 1 : Math.min(open, 0.3)));
    const lily = water.groups.filter((group) => group.lily)[pick];
    if (lily) {
      water.ripple(lily.x + lily.ox, lily.y + lily.oy, 0.55);
      sound.touch();
    }
  };

  return (
    <div className="page home">
      <div className="side">
        <Intro home />
        <nav className="nav" aria-label="Sections">
          {sections.map((section, i) => (
            <Link
              key={section.href}
              href={section.href}
              className={lit === i ? "lit" : undefined}
              onMouseEnter={() => point(i)}
              onMouseLeave={() => point(-1)}
              onFocus={() => point(i)}
              onBlur={() => point(-1)}
            >
              <b>{section.name}</b>
              <i>{section.note}</i>
            </Link>
          ))}
        </nav>
        <div className="foot">
          <ThemeSwitch />
          <button type="button" className="plain-button" onClick={sound.toggle}>
            {sound.on ? "Turn sound off" : "Turn sound on"}
          </button>
        </div>
      </div>
      <main id="main" className="pond-space">
        <PondCanvas
          className="pond"
          label="A small painted lily pond. Move through the leaves to part them and find the koi underneath."
          scene={(engine, small) => (small ? engine.SMALL : engine.POOL)}
          still={(light, small) => `/pond/pond-${light}${small ? "-phone" : ""}.webp`}
          detail={1.15}
          pondRef={pond}
          onReady={onReady}
          onNear={(lily) => setLit(lily < 0 ? -1 : pairs.current.order.indexOf(lily))}
          onTouch={sound.touch}
        />
      </main>
    </div>
  );
}
