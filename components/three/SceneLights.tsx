import type { JSX } from "react";

interface SceneLightsProps {
  readonly prefersReducedMotion: boolean;
}

/**
 * SceneLights establishes the ambient and key lighting.
 */
export default function SceneLights({ prefersReducedMotion }: SceneLightsProps): JSX.Element {
  return (
    <>
      <ambientLight intensity={prefersReducedMotion ? 0.3 : 0.45} />
      <directionalLight intensity={prefersReducedMotion ? 0.6 : 1} position={[3, 4, 5]} castShadow />
    </>
  );
}
