"use client";

import dynamic from "next/dynamic";

/**
 * Lazy-loaded custom cursor — deferred so it doesn't block initial render.
 * Uses `ssr: false` since it relies on pointer events and GSAP.
 */
const CustomCursor = dynamic(() => import("./CustomCursor"), {
  ssr: false,
  loading: () => null,
});

export default function LazyCustomCursor() {
  return <CustomCursor />;
}
