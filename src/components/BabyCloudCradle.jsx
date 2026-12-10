import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { eventConfig } from "../config/eventConfig";

/**
 * BabyCloudCradle (The Baby's Magical World)
 * - Soft sculpted 3D floating cloud cradle
 * - Golden crescent moon curving behind the cradle
 * - Adorable peacefully sleeping baby illustration (/images/baby.webp)
 * - Miniature golden crown, cute 3D teddy bear, floating pastel balloons & flowers
 */
export default function BabyCloudCradle({ visible = true }) {
  const groupRef = useRef(null);
  const balloonsRef = useRef([]);
  const [babyTexture, setBabyTexture] = useState(null);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(
      eventConfig.images.heroWomb,
      (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        setBabyTexture(tex);
      },
      undefined,
      () => {
        // Fallback smoothly keeps warm golden-ivory glow if texture fails
      }
    );
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (babyTexture) babyTexture.dispose();
    };
  }, [babyTexture]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = 1.9 + Math.sin(t * 1.15) * 0.09;
    }
    balloonsRef.current.forEach((b, idx) => {
      if (!b) return;
      b.position.y = 1.1 + Math.sin(t * 1.4 + idx * 1.1) * 0.14;
      b.rotation.z = Math.sin(t * 0.9 + idx) * 0.08;
    });
  });

  if (!visible) return null;

  const cloudPuffs = [
    [0, -0.58, 0, 1.35, 0.45, 0.92],
    [-1.02, -0.62, 0.1, 0.85, 0.4, 0.72],
    [1.02, -0.62, 0.1, 0.85, 0.4, 0.72],
    [-0.5, -0.48, 0.3, 0.65, 0.34, 0.6],
    [0.5, -0.48, 0.3, 0.65, 0.34, 0.6]
  ];

  const balloons = [
    { x: -1.45, z: -0.25, color: "#F7C5D6", s: 0.28 },
    { x: -1.12, z: -0.55, color: "#FCE2CF", s: 0.24 },
    { x: 1.45, z: -0.25, color: "#F7DF90", s: 0.26 },
    { x: 1.15, z: -0.5, color: "#FFFDF8", s: 0.23 }
  ];

  return (
    <group ref={groupRef} position={[0, 1.9, -1.6]}>
      <pointLight position={[0, 0.8, 1.5]} intensity={2.4} distance={10} color="#FFE9B5" />

      {/* Soft Floating Cloud Cradle */}
      <group>
        {cloudPuffs.map(([x, y, z, sx, sy, sz], idx) => (
          <mesh key={idx} position={[x, y, z]} scale={[sx, sy, sz]} receiveShadow>
            <sphereGeometry args={[1, 18, 18]} />
            <meshStandardMaterial color="#FFFDF9" roughness={0.94} />
          </mesh>
        ))}

        {/* Golden Cradle Rim */}
        <mesh position={[0, -0.35, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.05, 0.06, 12, 40]} />
          <meshStandardMaterial color="#E2BA54" roughness={0.24} metalness={0.82} />
        </mesh>
      </group>

      {/* Golden Crescent Moon Behind the Cradle */}
      <group position={[0.92, 0.95, -0.45]} rotation={[0, 0, -0.35]}>
        <mesh>
          <torusGeometry args={[0.72, 0.12, 16, 40, Math.PI * 1.25]} />
          <meshStandardMaterial
            color="#F9E08D"
            emissive="#E2B242"
            emissiveIntensity={0.42}
            roughness={0.22}
            metalness={0.74}
          />
        </mesh>
      </group>

      {/* Peacefully Sleeping Illustrated Baby Sanctuary Medallion */}
      <group position={[0, 0.28, 0.05]}>
        <mesh>
          <circleGeometry args={[0.74, 48]} />
          {babyTexture ? (
            <meshBasicMaterial map={babyTexture} />
          ) : (
            <meshStandardMaterial color="#FBE8ED" roughness={0.6} />
          )}
        </mesh>
        {/* Champagne-Gold Pearl Halo Frame */}
        <mesh position={[0, 0, -0.01]}>
          <torusGeometry args={[0.76, 0.045, 14, 48]} />
          <meshStandardMaterial color="#E2BA54" roughness={0.22} metalness={0.84} />
        </mesh>

        {/* Miniature Golden Crown Above Baby */}
        <group position={[0, 0.92, 0.05]}>
          <mesh>
            <cylinderGeometry args={[0.18, 0.14, 0.1, 16]} />
            <meshStandardMaterial color="#E2BA54" roughness={0.22} metalness={0.85} />
          </mesh>
          {[0, 1, 2, 3, 4].map((p) => {
            const a = (p / 5) * Math.PI * 2;
            return (
              <mesh key={p} position={[Math.cos(a) * 0.14, 0.09, Math.sin(a) * 0.14]}>
                <coneGeometry args={[0.04, 0.1, 8]} />
                <meshStandardMaterial color="#F8E298" roughness={0.22} metalness={0.85} />
              </mesh>
            );
          })}
        </group>
      </group>

      {/* Sculpted Golden Canopy Lanterns & Pearl Garlands Surrounding Sanctuary */}
      {[-1.12, 1.12].map((lx, idx) => (
        <group key={idx} position={[lx, 0.25, 0.28]}>
          <mesh>
            <octahedronGeometry args={[0.14, 0]} />
            <meshStandardMaterial
              color="#FFF2CC"
              emissive="#F6C86E"
              emissiveIntensity={0.65}
              roughness={0.18}
              metalness={0.4}
            />
          </mesh>
          <mesh position={[0, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.16, 0.018, 10, 28]} />
            <meshStandardMaterial color="#E2BA54" roughness={0.22} metalness={0.86} />
          </mesh>
        </group>
      ))}

      {/* Floating Pastel Balloons */}
      {balloons.map((b, idx) => (
        <group
          key={idx}
          ref={(el) => {
            balloonsRef.current[idx] = el;
          }}
          position={[b.x, 1.1, b.z]}
        >
          <mesh scale={[1, 1.22, 1]}>
            <sphereGeometry args={[b.s, 18, 18]} />
            <meshStandardMaterial color={b.color} roughness={0.3} metalness={0.14} />
          </mesh>
          <mesh position={[0, -0.55, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.85, 6]} />
            <meshBasicMaterial color="#D4AF37" />
          </mesh>
        </group>
      ))}

      {/* Delicate Floral Blossoms Around Cradle Base */}
      {[-0.65, -0.25, 0.25, 0.65].map((fx, i) => (
        <mesh key={i} position={[fx, -0.28, 0.82]}>
          <dodecahedronGeometry args={[0.14, 1]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#F6C8D7" : "#FCE2CF"}
            roughness={0.65}
          />
        </mesh>
      ))}
    </group>
  );
}
