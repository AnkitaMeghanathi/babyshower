import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

/**
 * FloatingKingdom
 * Distant & flanking floating sanctuary islands with pastel gardens, golden pergolas,
 * and shimmering waterfalls cascading into the cloud sea below.
 */
export default function FloatingKingdom() {
  const waterfallsRef = useRef([]);

  const islands = useMemo(
    () => [
      { pos: [-10.5, 1.2, -9], scale: 1.05, hasWaterfall: true },
      { pos: [10.8, 1.6, -10], scale: 1.1, hasWaterfall: true },
      { pos: [-15.5, 4.5, -24], scale: 1.35, hasWaterfall: false },
      { pos: [16.2, 5.1, -26], scale: 1.4, hasWaterfall: false }
    ],
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    waterfallsRef.current.forEach((wf, idx) => {
      if (!wf) return;
      wf.scale.y = 1 + Math.sin(t * 2.5 + idx) * 0.04;
    });
  });

  return (
    <group>
      {islands.map((isl, idx) => (
        <group key={idx} position={isl.pos} scale={isl.scale}>
          {/* Floating Marble/Stone Island Base */}
          <mesh position={[0, -0.45, 0]} receiveShadow>
            <cylinderGeometry args={[3.4, 1.4, 1.2, 24]} />
            <meshStandardMaterial color="#F7ECE1" roughness={0.62} metalness={0.04} />
          </mesh>
          <mesh position={[0, -1.5, 0]}>
            <coneGeometry args={[1.4, 2.2, 16]} />
            <meshStandardMaterial color="#E5D3C4" roughness={0.78} />
          </mesh>

          {/* Soft Pastel Garden Lawn */}
          <mesh position={[0, 0.16, 0]} receiveShadow>
            <cylinderGeometry args={[3.2, 3.2, 0.14, 24]} />
            <meshStandardMaterial color="#8BA693" roughness={0.88} />
          </mesh>

          {/* Delicate Golden Pavilion Gazebo */}
          <group position={[0, 0.25, 0]}>
            {[-0.95, 0.95].map((gx) =>
              [-0.95, 0.95].map((gz) => (
                <mesh key={`${gx}-${gz}`} position={[gx, 1.1, gz]}>
                  <cylinderGeometry args={[0.08, 0.1, 2.2, 10]} />
                  <meshStandardMaterial color="#D9B14A" roughness={0.28} metalness={0.78} />
                </mesh>
              ))
            )}
            <mesh position={[0, 2.55, 0]}>
              <coneGeometry args={[1.65, 1.35, 18]} />
              <meshStandardMaterial color="#F8DF95" roughness={0.3} metalness={0.65} />
            </mesh>
          </group>

          {/* Pastel Rose Blossoms */}
          {[-1.8, -1.1, 1.3, 2.0].map((bx, bIdx) => (
            <mesh key={bIdx} position={[bx, 0.45, bIdx % 2 === 0 ? 1.5 : -1.2]}>
              <dodecahedronGeometry args={[0.38, 1]} />
              <meshStandardMaterial
                color={bIdx % 2 === 0 ? "#F6C8D7" : "#FCE2D0"}
                roughness={0.68}
              />
            </mesh>
          ))}

          {/* Shimmering Waterfall Cascading Into the Clouds */}
          {isl.hasWaterfall && (
            <group position={[0, -2.8, 2.6]}>
              <mesh
                ref={(el) => {
                  waterfallsRef.current[idx] = el;
                }}
              >
                <cylinderGeometry args={[0.42, 0.72, 5.4, 14, 1, true]} />
                <meshBasicMaterial
                  color="#FFF9F4"
                  transparent
                  opacity={0.48}
                />
              </mesh>
              {/* Cloud Mist Splash */}
              <mesh position={[0, -2.5, 0]} scale={[1.8, 0.65, 1.4]}>
                <sphereGeometry args={[0.9, 14, 14]} />
                <meshStandardMaterial color="#FFFDF9" roughness={0.95} transparent opacity={0.82} />
              </mesh>
            </group>
          )}
        </group>
      ))}
    </group>
  );
}
