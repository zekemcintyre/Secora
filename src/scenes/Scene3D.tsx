import { ThreeCanvas } from "@remotion/three";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * IMPORTANT Remotion + Three.js rule:
 * Never use useFrame() / clocks / Math.random() for animation.
 * Drive everything from useCurrentFrame() so every frame renders deterministically.
 */
export const Scene3D: React.FC<{ color: string }> = ({ color }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 12 } });
  const rotY = frame * 0.03;
  const rotX = Math.sin(frame / 40) * 0.4;
  const camZ = interpolate(frame, [0, 240], [7, 4.5], { extrapolateRight: "clamp" });

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ fov: 60, position: [0, 0, camZ] }}
      style={{ position: "absolute" }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} />
      <pointLight position={[-4, -2, 3]} intensity={30} color="#ff7ad9" />

      {/* Hero object */}
      <mesh rotation={[rotX, rotY, 0]} scale={entrance}>
        <torusKnotGeometry args={[1, 0.32, 200, 32]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.25} />
      </mesh>

      {/* Orbiting spheres */}
      {[0, 1, 2, 3, 4].map((i) => {
        const a = frame * 0.02 + (i / 5) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 2.6, Math.sin(a * 2) * 0.5, Math.sin(a) * 2.6]} scale={entrance * 0.25}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color="#ffffff" emissive={color} emissiveIntensity={0.6} />
          </mesh>
        );
      })}
    </ThreeCanvas>
  );
};
