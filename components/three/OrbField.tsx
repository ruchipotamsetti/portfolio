import { useFrame } from "@react-three/fiber";
import type { JSX } from "react";
import { useCallback, useMemo, useRef } from "react";
import { Color, MathUtils, type Group, type Mesh, type MeshStandardMaterial } from "three";
import { scrollStore } from "@hooks/scrollStore";

type OrbConfig = {
  readonly position: [number, number, number];
  readonly color: string;
  readonly size: number;
};

const ORB_CONFIG: readonly OrbConfig[] = [
  { position: [-3.6, 1.2, -4.3], color: "#38bdf8", size: 0.32 },
  { position: [2.5, -0.4, -3.6], color: "#f472b6", size: 0.26 },
  { position: [0.8, 2.2, -4.6], color: "#a855f7", size: 0.38 },
  { position: [-1.4, -1.5, -3.9], color: "#facc15", size: 0.24 },
];

interface OrbFieldProps {
  readonly prefersReducedMotion: boolean;
}

/**
 * OrbField animates the floating orb cluster.
 * Reads from the shared scrollStore so its behaviour reflects which portfolio
 * section the user is currently viewing — calm during Hero/Contact, energetic
 * during Skills.
 *
 * All store values are smoothed per-frame via lerp to prevent vibration
 * caused by rapid scroll updates.
 */
export default function OrbField({ prefersReducedMotion }: OrbFieldProps): JSX.Element {
  const groupRef = useRef<Group | null>(null);
  const orbRefs = useRef<Array<Mesh | null>>(ORB_CONFIG.map(() => null));
  const basePositions = useMemo(() => ORB_CONFIG.map((orb) => [...orb.position] as [number, number, number]), []);
  const colors = useMemo(() => ORB_CONFIG.map((orb) => new Color(orb.color)), []);

  /* Smoothed copies of scroll store values — lerped each frame to avoid jitter */
  const smooth = useRef({
    rotation: 0,
    lift: 0,
    glowIntensity: 0.08,
    waveAmplitude: 0,
  });

  /* Phase accumulators for each orb's float animation — avoids jumps when speed changes */
  const phases = useRef<number[]>(ORB_CONFIG.map((_, i) => i * 1.0));

  const registerOrb = useCallback(
    (index: number) => (mesh: Mesh | null) => {
      orbRefs.current[index] = mesh;
      if (mesh) {
        mesh.position.set(...basePositions[index]);
      }
    },
    [basePositions],
  );

  useFrame(({ clock }, delta) => {
    const { rotation, lift, glowIntensity, waveAmplitude } = scrollStore;

    /* Clamp delta to avoid huge jumps when tab is backgrounded */
    const dt = Math.min(delta, 0.1);

    /* ── Smooth all store values with frame-rate-independent damping ── */
    const smoothing = 1 - Math.pow(0.02, dt); // gentle ~6% blend at 60fps
    smooth.current.rotation = MathUtils.lerp(smooth.current.rotation, rotation, smoothing);
    smooth.current.lift = MathUtils.lerp(smooth.current.lift, lift, smoothing);
    smooth.current.glowIntensity = MathUtils.lerp(smooth.current.glowIntensity, glowIntensity, smoothing);
    smooth.current.waveAmplitude = MathUtils.lerp(smooth.current.waveAmplitude, waveAmplitude, smoothing);

    const s = smooth.current;

    if (groupRef.current) {
      groupRef.current.rotation.y = MathUtils.lerp(groupRef.current.rotation.y, s.rotation, smoothing);
    }

    orbRefs.current.forEach((mesh, index) => {
      if (!mesh) {
        return;
      }

      const [baseX, baseY, baseZ] = basePositions[index];
      const floatMagnitude = 0.12 + s.waveAmplitude * 0.25;
      const floatSpeed = 0.4 + s.waveAmplitude * 0.3;

      /* Accumulate phase instead of using elapsed * speed — prevents jumps */
      phases.current[index] += dt * floatSpeed;
      const float = prefersReducedMotion ? 0 : Math.sin(phases.current[index]) * floatMagnitude;
      const liftOffset = prefersReducedMotion ? 0 : s.lift * (index % 2 === 0 ? 1 : -1);

      /* Apply base position with smoothing, then add float directly */
      const posSmoothing = 1 - Math.pow(0.05, dt); // ~5% per frame at 60fps
      mesh.position.x = MathUtils.lerp(mesh.position.x, baseX, posSmoothing);
      mesh.position.z = MathUtils.lerp(mesh.position.z, baseZ, posSmoothing);
      mesh.position.y = MathUtils.lerp(mesh.position.y, baseY + liftOffset, posSmoothing) + float;
      mesh.rotation.y += (prefersReducedMotion ? 0.001 : 0.003 + s.waveAmplitude * 0.003) * (dt * 60);

      const material = mesh.material as MeshStandardMaterial;
      material.emissiveIntensity = MathUtils.lerp(
        material.emissiveIntensity,
        prefersReducedMotion ? 0.12 : s.glowIntensity,
        0.04,
      );
    });
  });

  return (
    <group ref={groupRef}>
      {ORB_CONFIG.map((orb, index) => (
        <mesh key={`${orb.color}-${index}`} ref={registerOrb(index)} castShadow>
          <sphereGeometry args={[orb.size, 48, 48]} />
          <meshStandardMaterial
            color={colors[index]}
            emissive={colors[index]}
            emissiveIntensity={prefersReducedMotion ? 0.12 : 0.25}
            roughness={0.34}
            metalness={0.28}
          />
        </mesh>
      ))}
    </group>
  );
}
