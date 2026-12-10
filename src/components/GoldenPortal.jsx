import React, { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";

/**
 * GoldenPortal
 * Enormous circular golden celestial portal (not a conventional door)
 * with counter-rotating engraved rings, celestial symbols, floating royal crown,
 * and volumetric golden light activation.
 */
export default function GoldenPortal({
  portalActivated = false,
  nearPortal = false,
  onActivate
}) {
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const symbolsGroupRef = useRef(null);
  const crownRef = useRef(null);
  const coreMeshRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const symbolAngles = useMemo(
    () => Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2),
    []
  );

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const spinBoost = portalActivated ? 2.8 : hovered || nearPortal ? 1.25 : 0.45;

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.22 * spinBoost;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.35 * spinBoost;
    }
    if (symbolsGroupRef.current) {
      symbolsGroupRef.current.rotation.z += delta * 0.18 * spinBoost;
    }
    if (crownRef.current) {
      crownRef.current.position.y = 2.85 + Math.sin(t * 1.8) * 0.08;
    }
    if (coreMeshRef.current) {
      const targetScale = portalActivated ? 2.4 : hovered || nearPortal ? 1.06 : 0.96;
      const s = coreMeshRef.current.scale.x;
      const next = s + (targetScale - s) * Math.min(1, delta * 3);
      coreMeshRef.current.scale.set(next, next, 1);
    }
  });

  return (
    <group position={[0, 2.75, 2.75]}>
      {/* Warm Portal Light */}
      <pointLight
        position={[0, 0, 1.2]}
        intensity={portalActivated ? 6.5 : nearPortal || hovered ? 3.8 : 2.0}
        distance={16}
        color="#FFE7A2"
      />

      {/* Main Monumental Engraved Circular Golden Portal Frame */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onActivate?.();
        }}
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "";
        }}
      >
        <torusGeometry args={[2.25, 0.16, 20, 64]} />
        <meshStandardMaterial
          color="#E2BA54"
          roughness={0.22}
          metalness={0.86}
          emissive="#9E7216"
          emissiveIntensity={hovered || nearPortal ? 0.38 : 0.18}
        />
      </mesh>

      {/* Outer Floating Ornamental Ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[2.62, 0.055, 14, 64]} />
        <meshStandardMaterial
          color="#F7DF92"
          roughness={0.24}
          metalness={0.82}
          emissive="#B88922"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Inner Counter-Rotating Ornamental Ring */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[1.92, 0.045, 12, 56]} />
        <meshStandardMaterial
          color="#FCE5A2"
          roughness={0.2}
          metalness={0.84}
          emissive="#C69628"
          emissiveIntensity={0.28}
        />
      </mesh>

      {/* 12 Orbiting Celestial Symbols / Gem Medallions */}
      <group ref={symbolsGroupRef}>
        {symbolAngles.map((ang, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(ang) * 2.44, Math.sin(ang) * 2.44, 0.08]}
          >
            <octahedronGeometry args={[idx % 3 === 0 ? 0.13 : 0.08, 0]} />
            <meshBasicMaterial color={idx % 2 === 0 ? "#FFF8DC" : "#F8C8D8"} />
          </mesh>
        ))}
      </group>

      {/* Magnificent Royal Crown Above the Portal */}
      <group ref={crownRef} position={[0, 2.85, 0.08]}>
        <mesh>
          <cylinderGeometry args={[0.52, 0.42, 0.28, 20]} />
          <meshStandardMaterial color="#E2BA54" roughness={0.22} metalness={0.86} />
        </mesh>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 0.42, 0.24, Math.sin(a) * 0.42]}
            >
              <coneGeometry args={[0.1, 0.28, 10]} />
              <meshStandardMaterial color="#F7DF92" roughness={0.2} metalness={0.85} />
            </mesh>
          );
        })}
        <mesh position={[0, 0.12, 0.48]}>
          <octahedronGeometry args={[0.12, 0]} />
          <meshBasicMaterial color="#F7B2C8" />
        </mesh>
      </group>

      {/* Glowing Volumetric Portal Energy Disc */}
      <mesh
        ref={coreMeshRef}
        position={[0, 0, -0.05]}
        onClick={(e) => {
          e.stopPropagation();
          onActivate?.();
        }}
      >
        <circleGeometry args={[1.88, 48]} />
        <meshBasicMaterial
          color="#FFF7DC"
          transparent
          opacity={portalActivated ? 0.18 : 0.42}
        />
      </mesh>
    </group>
  );
}
