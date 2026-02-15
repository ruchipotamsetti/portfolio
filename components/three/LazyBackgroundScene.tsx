"use client";

import dynamic from "next/dynamic";
import type { JSX } from "react";

/**
 * Thin wrapper that lazily loads the full Three.js BackgroundScene.
 * This defers ~500 KB+ of three / @react-three/* JS so it doesn't
 * block the initial page paint.
 */
const BackgroundScene = dynamic(() => import("./BackgroundScene"), {
  ssr: false,
  loading: () => null,
});

export default function LazyBackgroundScene(): JSX.Element | null {
  return <BackgroundScene />;
}
