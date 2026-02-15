"use client";

import { useEffect, useRef, type DependencyList, type MutableRefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type ScrollTriggerSetup = (helpers: {
  readonly scope: HTMLElement;
  readonly gsap: typeof gsap;
  readonly ScrollTrigger: typeof ScrollTrigger;
  readonly selector: ReturnType<typeof gsap.utils.selector>;
}) => void;

interface UseScrollTriggerArgs {
  readonly callback: ScrollTriggerSetup;
  readonly deps?: DependencyList;
}

/**
 * useScrollTrigger provides a gsap.context-scoped setup with automatic cleanup.
 */
export function useScrollTrigger({ callback, deps = [] }: UseScrollTriggerArgs): MutableRefObject<HTMLDivElement | null> {
  const scopeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) {
      return;
    }

    const selector = gsap.utils.selector(scope);
    const ctx = gsap.context(() => {
      callback({ scope, gsap, ScrollTrigger, selector });
    }, scope);

    return () => {
      ctx.revert();
    };
  }, [callback, ...deps]);

  return scopeRef;
}
