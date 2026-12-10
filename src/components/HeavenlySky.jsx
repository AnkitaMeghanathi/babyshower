import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

/**
 * HeavenlySky
 * Endless warm sunrise sky dome (warm ivory, soft blush pink, sunset peach, champagne gold)
 * with volumetric sunrise glow orb, subtle twinkling celestial stars, and global illumination.
 */
export default function HeavenlySky() {
  const starsRef = useRef(null);

  const skyShader = useMemo(
    () => ({
      uniforms: {
        topColor: { value: new THREE.Color("#FBE8EC") },     // Soft blush pink zenith
        midColor: { value: new THREE.Color("#FCE7D6") },     // Gentle sunset peach
        horizonColor: { value: new THREE.Color("#FFF9F0") }  // Warm ivory horizon
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPos = worldPosition.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 horizonColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          vec3 col = mix(horizonColor, midColor, smoothstep(-0.15, 0.25, h));
          col = mix(col, topColor, smoothstep(0.25, 0.85, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `
    }),
    []
  );

  const starPositions = useMemo(() => {
    const count = 240;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 95;
      arr[i * 3 + 1] = 6 + Math.random() * 34;
      arr[i * 3 + 2] = 40 - Math.random() * 115;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (starsRef.current) {
      starsRef.current.rotation.y = clock.getElapsedTime() * 0.008;
    }
  });

  return (
    <group>
      {/* Atmospheric Exponential Fog */}
      <fogExp2 attach="fog" args={["#FAF0E8", 0.016]} />

      {/* Warm Sunrise Global Illumination & Rim Lighting */}
      <hemisphereLight args={["#FFFDF8", "#F2D2C8", 1.35]} />
      <directionalLight
        position={[8, 16, -24]}
        intensity={1.9}
        color="#FFE9C2"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-10, 8, 18]} intensity={0.75} color="#FAD8E2" />
      <pointLight position={[0, 12, -32]} intensity={3.2} distance={90} color="#FFE4A8" />

      {/* Gradient Sunrise Sky Dome */}
      <mesh scale={[115, 115, 115]}>
        <sphereGeometry args={[1, 32, 24]} />
        <shaderMaterial
          attach="material"
          args={[skyShader]}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Warm Golden Sunrise Glow Orb Behind the Kingdom */}
      <group position={[0, 11, -54]}>
        <mesh>
          <sphereGeometry args={[6.8, 32, 32]} />
          <meshBasicMaterial color="#FFF6DC" />
        </mesh>
        <mesh>
          <sphereGeometry args={[10.5, 32, 32]} />
          <meshBasicMaterial color="#FCE0A6" transparent opacity={0.28} depthWrite={false} />
        </mesh>
      </group>

      {/* Subtle Celestial Stars */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={starPositions.length / 3}
            array={starPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial color="#FFF7DA" size={0.18} transparent opacity={0.78} />
      </points>
    </group>
  );
}
