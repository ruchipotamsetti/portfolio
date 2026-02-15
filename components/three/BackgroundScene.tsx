"use client";

import { Canvas } from "@react-three/fiber";
import type { JSX } from "react";
import { Suspense } from "react";
import OrbField from "./OrbField";
import SceneEnvironment from "./SceneEnvironment";
import SceneLights from "./SceneLights";
import { usePrefersReducedMotion } from "@hooks/usePrefersReducedMotion";

/**
 * BackgroundScene renders subtle 3D motion that responds to scroll progress.
 * Animation state is driven by the shared scrollStore (updated by ScrollNarrative)
 * so the background reacts to which section the user is currently reading,
 * reinforcing the scrollytelling narrative visually.
 */
export default function BackgroundScene(): JSX.Element {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 45, near: 0.1, far: 50 }}
        style={{ width: "100%", height: "100%", background: "transparent" }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
        shadows
      >
        <Suspense fallback={null}>
          <SceneLights prefersReducedMotion={prefersReducedMotion} />
          <OrbField prefersReducedMotion={prefersReducedMotion} />
          <SceneEnvironment prefersReducedMotion={prefersReducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  );
}
