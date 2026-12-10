import React, { useMemo } from "react";

/**
 * CelestialStaircase
 * Floating marble staircase rising gracefully out of the clouds up to the
 * Golden Celestial Portal platform, lined with champagne-gold trim and warm lantern orbs.
 */
export default function CelestialStaircase() {
  const steps = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        index: i,
        y: -1.8 + i * 0.145,
        z: 19.5 - i * 1.15,
        width: 4.8 - i * 0.06
      })),
    []
  );

  return (
    <group>
      {/* Floating Marble Platform Supporting the Celestial Portal */}
      <mesh position={[0, 0.1, 2.6]} receiveShadow>
        <cylinderGeometry args={[4.8, 3.6, 0.48, 32]} />
        <meshStandardMaterial color="#FFFDF8" roughness={0.34} metalness={0.06} />
      </mesh>
      <mesh position={[0, 0.35, 2.6]}>
        <torusGeometry args={[4.75, 0.07, 10, 48]} />
        <meshStandardMaterial color="#DFBA58" roughness={0.24} metalness={0.82} />
      </mesh>

      {/* 14 Ascending Floating Marble Steps */}
      {steps.map((s) => (
        <group key={s.index} position={[0, s.y, s.z]}>
          {/* Pearl Marble Tread */}
          <mesh receiveShadow castShadow>
            <boxGeometry args={[s.width, 0.16, 1.05]} />
            <meshStandardMaterial color="#FFFDF9" roughness={0.32} metalness={0.05} />
          </mesh>

          {/* Rose-Gold Edge Trim */}
          <mesh position={[0, 0.07, 0.51]}>
            <boxGeometry args={[s.width + 0.05, 0.04, 0.06]} />
            <meshStandardMaterial color="#E0B660" roughness={0.25} metalness={0.8} />
          </mesh>

          {/* Soft Blush Runner Down the Center */}
          <mesh position={[0, 0.086, 0]}>
            <boxGeometry args={[s.width * 0.42, 0.02, 1.02]} />
            <meshStandardMaterial color="#F6D0DC" roughness={0.78} />
          </mesh>

          {/* Glowing Golden Lantern Posts Every 3 Steps */}
          {s.index % 3 === 1 &&
            [-1, 1].map((side) => (
              <group key={side} position={[side * (s.width * 0.46), 0.55, 0]}>
                <mesh>
                  <cylinderGeometry args={[0.04, 0.06, 0.95, 10]} />
                  <meshStandardMaterial color="#D9B14A" roughness={0.26} metalness={0.82} />
                </mesh>
                <mesh position={[0, 0.54, 0]}>
                  <sphereGeometry args={[0.13, 12, 12]} />
                  <meshBasicMaterial color="#FFF4C4" />
                </mesh>
              </group>
            ))}
        </group>
      ))}
    </group>
  );
}
