import { ContactShadows, Environment } from "@react-three/drei";
import type { JSX } from "react";

interface SceneEnvironmentProps {
  readonly prefersReducedMotion: boolean;
}

/**
 * SceneEnvironment adds ground shadows and HDR lighting.
 */
export default function SceneEnvironment({ prefersReducedMotion }: SceneEnvironmentProps): JSX.Element {
  return (
    <>
      <ContactShadows
        position={[0, -2.2, 0]}
        opacity={prefersReducedMotion ? 0.18 : 0.26}
        scale={9.5}
        blur={2.6}
        frames={1}
      />
      <Environment preset="night" background={false} />
    </>
  );
}
