"use client";

import type { JSX } from "react";
import { useEffect, useRef, useState } from "react";

interface DemoVideoProps {
  readonly src: string;
  readonly poster: string;
  /** Describes what the video shows, for screen readers. */
  readonly label: string;
  readonly className?: string;
  /** Show the browser's play, pause and seek controls. */
  readonly controls?: boolean;
}

/**
 * DemoVideo plays a short, muted, looping product demo, and only while it's on
 * screen, so it doesn't download or run in the background. Until it plays, the
 * poster image shows. People who prefer reduced motion get the poster, with
 * playback controls when `controls` is set, instead of autoplay.
 */
export default function DemoVideo({ src, poster, label, className, controls = false }: DemoVideoProps): JSX.Element {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {
            /* Autoplay can be blocked (for example in low-power mode); the poster stays. */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <video
      ref={videoRef}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      controls={controls}
      aria-label={label}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
