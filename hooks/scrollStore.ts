/**
 * Module-level mutable store for cross-component scroll animation state.
 * Section components write to this via GSAP ScrollTrigger with scrub,
 * and the BackgroundScene/OrbField reads from it in useFrame.
 * Using a plain object avoids React re-renders for smooth 60fps animation updates.
 */
export const scrollStore = {
  /** Orbital rotation driven by cumulative scroll progress (0 = calm, 0.55 = max) */
  rotation: 0,
  /** Vertical lift/displacement of background orbs */
  lift: 0,
  /** Emissive glow intensity for background orbs */
  glowIntensity: 0.08,
  /** Wave amplitude controlling float magnitude and speed (0 = calm, 1 = most active) */
  waveAmplitude: 0,
  /** Progress through the skills section for skill orb reveal (0-1) */
  skillsRevealProgress: 0,
};
