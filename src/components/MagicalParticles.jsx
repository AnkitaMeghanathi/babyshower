import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

/**
 * MagicalParticles
 * - Golden glowing celestial dust reacting subtly to pointer movement
 * - Fluttering 3D butterflies along smooth curved paths
 * - Drifting blush-pink flower petals
 */
export default function MagicalParticles({ portalActivated = false }) {
  const dustRef = useRef(null);
  const butterfliesRef = useRef([]);
  const petalsRef = useRef([]);

  const dustPositions = useMemo(() => {
    const count = 260;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 32;
      arr[i * 3 + 1] = -1 + Math.random() * 14;
      arr[i * 3 + 2] = 36 - Math.random() * 58;
    }
    return arr;
  }, []);

  const butterflySpecs = useMemo(
    () => [
      { base: [-2.4, 2.2, 16], color: "#F7C5D6", speed: 1.1, phase: 0 },
      { base: [2.5, 2.6, 13], color: "#F9E29C", speed: 0.95, phase: 1.2 },
      { base: [-1.8, 3.0, 9.5], color: "#FCE3D2", speed: 1.25, phase: 2.3 },
      { base: [2.1, 2.1, 7.2], color: "#F7C5D6", speed: 1.05, phase: 3.4 },
      { base: [-1.2, 3.4, 3.2], color: "#FFF3C4", speed: 1.15, phase: 4.1 },
      { base: [1.3, 3.1, 2.8], color: "#F8D1DF", speed: 1.0, phase: 5.0 }
    ],
    []
  );

  const petalSpecs = useMemo(
    () =>
      Array.from({ length: 38 }, (_, i) => ({
        x: (Math.random() - 0.5) * 16,
        y: 1 + Math.random() * 8,
        z: 24 - Math.random() * 34,
        speed: 0.45 + Math.random() * 0.7,
        phase: i * 0.7,
        color: i % 2 === 0 ? "#F6C8D7" : "#FCE2CF"
      })),
    []
  );

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.getElapsedTime();

    if (dustRef.current) {
      dustRef.current.rotation.y += delta * (portalActivated ? 0.14 : 0.025);
      dustRef.current.position.x += (pointer.x * 0.6 - dustRef.current.position.x) * 0.04;
      dustRef.current.position.y += (pointer.y * 0.3 - dustRef.current.position.y) * 0.04;
    }

    butterfliesRef.current.forEach((bGroup, idx) => {
      if (!bGroup) return;
      const spec = butterflySpecs[idx];
      const flap = Math.sin(t * 9.5 + spec.phase) * 0.72;
      if (bGroup.children[0]) bGroup.children[0].rotation.y = flap;
      if (bGroup.children[1]) bGroup.children[1].rotation.y = -flap;

      bGroup.position.x = spec.base[0] + Math.sin(t * spec.speed + spec.phase) * 0.85;
      bGroup.position.y = spec.base[1] + Math.cos(t * spec.speed * 1.3 + spec.phase) * 0.42;
      bGroup.position.z = spec.base[2] + Math.sin(t * 0.6 + spec.phase) * 0.55;
      bGroup.rotation.y = Math.cos(t * spec.speed + spec.phase) * 0.4;
    });

    petalsRef.current.forEach((pMesh, idx) => {
      if (!pMesh) return;
      const spec = petalSpecs[idx];
      pMesh.position.y -= spec.speed * delta;
      pMesh.position.x += Math.sin(t * 1.4 + spec.phase) * 0.008;
      pMesh.rotation.x += delta * 0.9;
      pMesh.rotation.z += delta * 0.6;
      if (pMesh.position.y < -1.2) {
        pMesh.position.y = 8.5;
      }
    });
  });

  return (
    <group>
      {/* Golden Dust Field */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={dustPositions.length / 3}
            array={dustPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#F7DF90"
          size={portalActivated ? 0.16 : 0.11}
          transparent
          opacity={0.85}
        />
      </points>

      {/* 3D Animated Butterflies */}
      {butterflySpecs.map((b, idx) => (
        <group
          key={`bfly-${idx}`}
          ref={(el) => {
            butterfliesRef.current[idx] = el;
          }}
          position={b.base}
        >
          <mesh position={[-0.12, 0, 0]}>
            <planeGeometry args={[0.24, 0.3]} />
            <meshBasicMaterial color={b.color} side={THREE.DoubleSide} transparent opacity={0.94} />
          </mesh>
          <mesh position={[0.12, 0, 0]}>
            <planeGeometry args={[0.24, 0.3]} />
            <meshBasicMaterial color={b.color} side={THREE.DoubleSide} transparent opacity={0.94} />
          </mesh>
        </group>
      ))}

      {/* Drifting Blush-Pink & Peach Flower Petals */}
      {petalSpecs.map((p, idx) => (
        <mesh
          key={`petal-${idx}`}
          ref={(el) => {
            petalsRef.current[idx] = el;
          }}
          position={[p.x, p.y, p.z]}
        >
          <planeGeometry args={[0.14, 0.19]} />
          <meshBasicMaterial color={p.color} side={THREE.DoubleSide} transparent opacity={0.86} />
        </mesh>
      ))}
    </group>
  );
}
