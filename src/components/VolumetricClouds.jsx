import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

/**
 * VolumetricClouds
 * Multi-layered soft ivory & warm peach clouds drifting smoothly through the sky
 * and parting gracefully when the celestial portal activates.
 */
export default function VolumetricClouds({ portalActivated = false }) {
  const cloudsGroupRef = useRef(null);
  const leftGateCloudsRef = useRef(null);
  const rightGateCloudsRef = useRef(null);

  const cloudClusters = useMemo(
    () => [
      // Distant horizon sea of clouds
      { pos: [-18, -3.8, -22], scale: 3.2, tint: "#FFFDF9", speed: 0.14 },
      { pos: [19, -4.2, -24], scale: 3.4, tint: "#FCF4EE", speed: 0.12 },
      { pos: [0, -5.5, -28], scale: 4.1, tint: "#FFF9F2", speed: 0.1 },
      { pos: [-24, 5.5, -34], scale: 3.6, tint: "#FBE8EC", speed: 0.16 },
      { pos: [25, 6.2, -32], scale: 3.5, tint: "#FCEAE0", speed: 0.15 },
      // Mid-journey flanking clouds
      { pos: [-11, -1.6, 8], scale: 2.2, tint: "#FFFDF9", speed: 0.18 },
      { pos: [11, -1.8, 10], scale: 2.3, tint: "#FDF1EC", speed: 0.2 },
      { pos: [-9.5, 2.2, 22], scale: 2.1, tint: "#FFF9F4", speed: 0.15 },
      { pos: [9.5, 1.8, 24], scale: 2.1, tint: "#FBEAE6", speed: 0.17 },
      // Lower staircase entrance clouds
      { pos: [-5.8, -1.9, 18], scale: 1.5, tint: "#FFFDF9", speed: 0.19 },
      { pos: [5.8, -1.9, 17], scale: 1.5, tint: "#FFF8F2", speed: 0.21 }
    ],
    []
  );

  const puffs = useMemo(
    () => [
      [0, 0, 0, 1.55, 0.72, 1.05],
      [-1.15, -0.18, 0.2, 1.05, 0.56, 0.88],
      [1.18, -0.15, 0.18, 1.1, 0.58, 0.9],
      [-0.52, 0.34, -0.1, 0.85, 0.52, 0.78],
      [0.58, 0.3, 0.12, 0.88, 0.54, 0.8]
    ],
    []
  );

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (cloudsGroupRef.current) {
      cloudsGroupRef.current.children.forEach((child, i) => {
        const spec = cloudClusters[i];
        if (!spec) return;
        child.position.x = spec.pos[0] + Math.sin(t * spec.speed + i) * 1.1;
        child.position.y = spec.pos[1] + Math.cos(t * spec.speed * 0.8 + i) * 0.22;
      });
    }

    // Separate portal clouds smoothly when activated
    const targetSep = portalActivated ? 5.2 : 0;
    if (leftGateCloudsRef.current) {
      leftGateCloudsRef.current.position.x +=
        (-2.2 - targetSep - leftGateCloudsRef.current.position.x) * Math.min(1, delta * 2.4);
    }
    if (rightGateCloudsRef.current) {
      rightGateCloudsRef.current.position.x +=
        (2.2 + targetSep - rightGateCloudsRef.current.position.x) * Math.min(1, delta * 2.4);
    }
  });

  return (
    <group>
      <group ref={cloudsGroupRef}>
        {cloudClusters.map((cluster, idx) => (
          <group key={idx} position={cluster.pos} scale={cluster.scale}>
            {puffs.map(([px, py, pz, sx, sy, sz], pIdx) => (
              <mesh key={pIdx} position={[px, py, pz]} scale={[sx, sy, sz]}>
                <sphereGeometry args={[1, 14, 14]} />
                <meshStandardMaterial
                  color={cluster.tint}
                  roughness={0.95}
                  metalness={0}
                  transparent
                  opacity={0.92}
                />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Parting Clouds Around the Celestial Portal */}
      <group ref={leftGateCloudsRef} position={[-2.2, 0.4, 5.2]} scale={1.15}>
        {puffs.map(([px, py, pz, sx, sy, sz], pIdx) => (
          <mesh key={`lg-${pIdx}`} position={[px, py, pz]} scale={[sx, sy, sz]}>
            <sphereGeometry args={[0.9, 14, 14]} />
            <meshStandardMaterial color="#FFFDF9" roughness={0.95} transparent opacity={0.86} />
          </mesh>
        ))}
      </group>
      <group ref={rightGateCloudsRef} position={[2.2, 0.4, 5.2]} scale={1.15}>
        {puffs.map(([px, py, pz, sx, sy, sz], pIdx) => (
          <mesh key={`rg-${pIdx}`} position={[px, py, pz]} scale={[sx, sy, sz]}>
            <sphereGeometry args={[0.9, 14, 14]} />
            <meshStandardMaterial color="#FDF2EE" roughness={0.95} transparent opacity={0.86} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
