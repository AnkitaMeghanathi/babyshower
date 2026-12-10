import React from "react";

/**
 * RoyalPalace
 * Enormous ivory & champagne-gold floating palace with domes, spires,
 * glowing arched windows, fluted golden columns, and marble terraces.
 */
export default function RoyalPalace() {
  const towerPositions = [
    { x: -6.4, z: -4.5, h: 10.5, r: 1.35 },
    { x: 6.4, z: -4.5, h: 10.5, r: 1.35 },
    { x: -3.9, z: -2.2, h: 8.6, r: 1.05 },
    { x: 3.9, z: -2.2, h: 8.6, r: 1.05 }
  ];

  return (
    <group position={[0, 0, -2.5]}>
      {/* Grand Floating Marble Palace Foundation */}
      <mesh position={[0, -0.55, -2.5]} receiveShadow>
        <cylinderGeometry args={[10.8, 6.2, 1.4, 32]} />
        <meshStandardMaterial color="#FBF4EA" roughness={0.42} metalness={0.06} />
      </mesh>
      <mesh position={[0, -2.1, -2.5]}>
        <coneGeometry args={[6.2, 2.2, 24]} />
        <meshStandardMaterial color="#EAD8C7" roughness={0.72} />
      </mesh>

      {/* Main Ivory Palace Hall Wings */}
      <mesh position={[0, 3.6, -5.2]} castShadow receiveShadow>
        <boxGeometry args={[12.8, 7.2, 4.6]} />
        <meshStandardMaterial color="#FFFBF4" roughness={0.35} metalness={0.05} />
      </mesh>

      {/* Champagne-Gold Cornice & Roof Trim */}
      <mesh position={[0, 7.35, -5.2]}>
        <boxGeometry args={[13.3, 0.42, 5.0]} />
        <meshStandardMaterial color="#DFBA58" roughness={0.26} metalness={0.8} />
      </mesh>

      {/* Grand Central Golden Dome & Spire */}
      <mesh position={[0, 7.6, -5.2]} castShadow>
        <sphereGeometry args={[3.3, 32, 22, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
        <meshStandardMaterial color="#FFFDF8" roughness={0.32} metalness={0.08} />
      </mesh>
      <mesh position={[0, 10.8, -5.2]}>
        <cylinderGeometry args={[0.16, 0.42, 2.2, 16]} />
        <meshStandardMaterial color="#DFBA58" roughness={0.22} metalness={0.86} />
      </mesh>
      <mesh position={[0, 12.1, -5.2]}>
        <octahedronGeometry args={[0.35, 0]} />
        <meshBasicMaterial color="#FFF3C2" />
      </mesh>

      {/* Elegant Palace Towers & Golden Domes */}
      {towerPositions.map((tp, idx) => (
        <group key={idx} position={[tp.x, 0, tp.z]}>
          <mesh position={[0, tp.h / 2, 0]} castShadow>
            <cylinderGeometry args={[tp.r * 0.88, tp.r, tp.h, 20]} />
            <meshStandardMaterial color="#FFF9F0" roughness={0.38} metalness={0.05} />
          </mesh>
          <mesh position={[0, tp.h + 0.2, 0]}>
            <cylinderGeometry args={[tp.r * 1.12, tp.r * 0.92, 0.45, 20]} />
            <meshStandardMaterial color="#DFBA58" roughness={0.26} metalness={0.82} />
          </mesh>
          <mesh position={[0, tp.h + 1.45, 0]}>
            <coneGeometry args={[tp.r * 1.05, 2.3, 20]} />
            <meshStandardMaterial color="#E6C262" roughness={0.26} metalness={0.78} />
          </mesh>
          {/* Glowing Tower Window */}
          <mesh position={[0, tp.h * 0.65, tp.r * 0.92]}>
            <boxGeometry args={[0.45, 1.1, 0.1]} />
            <meshBasicMaterial color="#FFF3C6" />
          </mesh>
        </group>
      ))}

      {/* Glowing Palace Sanctuary Windows */}
      {[-4.2, -2.4, 2.4, 4.2].map((wx) => (
        <mesh key={wx} position={[wx, 4.2, -2.86]}>
          <boxGeometry args={[0.78, 1.9, 0.1]} />
          <meshBasicMaterial color="#FFF4CA" />
        </mesh>
      ))}

      {/* Fluted Golden-Capped Entrance Pillars */}
      {[-2.8, 2.8].map((px) => (
        <group key={px} position={[px, 2.6, 0.2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.26, 0.32, 5.0, 20]} />
            <meshStandardMaterial color="#FFFBF4" roughness={0.34} />
          </mesh>
          <mesh position={[0, -2.5, 0]}>
            <cylinderGeometry args={[0.38, 0.44, 0.35, 20]} />
            <meshStandardMaterial color="#D9B14A" roughness={0.26} metalness={0.82} />
          </mesh>
          <mesh position={[0, 2.5, 0]}>
            <cylinderGeometry args={[0.44, 0.32, 0.35, 20]} />
            <meshStandardMaterial color="#D9B14A" roughness={0.26} metalness={0.82} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
