"use client";

import type { JSX, RefObject } from "react";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "@hooks/useTheme";
import type { Pond, PondLight, PondScene } from "./lilyPond";

type Engine = typeof import("./lilyPond");

interface PondCanvasProps {
  readonly className: string;
  /** Describes the painting for screen readers. */
  readonly label: string;
  /** Picks the scene. `small` is true when the painting is narrower than a phone. */
  readonly scene: (engine: Engine, small: boolean) => PondScene;
  /** Picture shown when the browser can't draw the pond. */
  readonly still: (light: PondLight, small: boolean) => string;
  /** How finely to draw, on top of the screen's own density. */
  readonly detail?: number;
  readonly pondRef?: RefObject<Pond | null>;
  readonly onReady?: (pond: Pond) => void;
  readonly onNear?: (lily: number) => void;
  /** The visitor is moving over the pond or pressed it. */
  readonly onTouch?: () => void;
}

const SMALL_BELOW = 560;

/**
 * PondCanvas loads the painting code after the page is readable, then paints the
 * scene in. Without WebGL 2 it shows a still picture of the same scene.
 */
export default function PondCanvas(props: PondCanvasProps): JSX.Element {
  const { className, label, still, pondRef } = props;
  const [theme] = useTheme();
  const light: PondLight = theme === "dark" ? "night" : "day";

  const host = useRef<HTMLDivElement | null>(null);
  const pond = useRef<Pond | null>(null);
  const latest = useRef({ ...props, light });
  latest.current = { ...props, light };

  const [small, setSmall] = useState<boolean | null>(null);
  const [flat, setFlat] = useState(false);

  /* Phones get their own composition. Checked again if the window changes size. */
  useEffect(() => {
    const element = host.current;
    if (!element) return undefined;
    const observer = new ResizeObserver(() => {
      if (element.clientWidth > 0) setSmall(element.clientWidth < SMALL_BELOW);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = host.current;
    if (!element || small === null) return undefined;
    let gone = false;
    let made: Pond | null = null;
    /* A fresh canvas each time, because a closed WebGL context can't be reopened. */
    const canvas = document.createElement("canvas");
    element.prepend(canvas);

    import("./lilyPond")
      .then((engine) => {
        if (gone) return;
        const now = latest.current;
        const density = (window.devicePixelRatio || 1) * (now.detail ?? 1);
        made = engine.mount(canvas, {
          ...now.scene(engine, small),
          light: now.light,
          host: element,
          dpr: Math.min(2, density),
          onNear: (lily) => latest.current.onNear?.(lily),
          onTouch: () => latest.current.onTouch?.(),
          onLost: () => setFlat(true),
        });
        pond.current = made;
        if (pondRef) pondRef.current = made;
        setFlat(!made);
        if (made) now.onReady?.(made);
      })
      .catch(() => {
        if (!gone) setFlat(true);
      });

    return () => {
      gone = true;
      made?.destroy();
      canvas.remove();
      pond.current = null;
      if (pondRef) pondRef.current = null;
    };
  }, [small, pondRef]);

  useEffect(() => {
    pond.current?.light(light);
  }, [light]);

  return (
    <div ref={host} className={`painting ${className}`} role="img" aria-label={label}>
      {flat ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={still(light, small ?? false)} alt="" />
      ) : null}
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={still("day", false)} alt="" />
      </noscript>
    </div>
  );
}
