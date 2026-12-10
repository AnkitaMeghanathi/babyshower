import { useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";

/**
 * CinematicCamera
 * Drives smooth 3D camera flight from distant clouds -> floating palace ->
 * marble staircase -> circular golden portal -> inside baby's magical world.
 * Adapts FOV & framing cleanly for mobile portrait vs desktop landscape.
 */
export default function CinematicCamera({
  scrollProgressRef,
  portalActivated = false,
  onSceneChange,
  onInsidePortal
}) {
  const { camera, size, pointer } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 9.5, 44));
  const lookTarget = useRef(new THREE.Vector3(0, 3.0, -4));
  const lastSceneRef = useRef(1);
  const insideCalledRef = useRef(false);
  const portalTimerRef = useRef(0);

  useFrame((_, delta) => {
    const p = scrollProgressRef.current || 0;
    const isPortrait = size.width / Math.max(size.height, 1) < 0.78;
    const desiredFov = isPortrait ? 56 : 46;

    if (Math.abs(camera.fov - desiredFov) > 0.2) {
      camera.fov = desiredFov;
      camera.updateProjectionMatrix();
    }

    // Scene 01 -> 04 camera waypoints along scroll progress [0..1]
    if (!portalActivated) {
      let desiredZ = 44 - p * 35.4; // 44 -> 8.6
      if (isPortrait) desiredZ += 1.6 * p; // Extra breathing room on mobile

      const desiredY = 9.2 - p * 6.55; // 9.2 -> 2.65
      const lookY = 4.2 - p * 1.5;     // 4.2 -> 2.7
      const lookZ = -6 + p * 8.2;      // -6 -> +2.2

      // Subtle desktop mouse parallax
      const px = isPortrait ? 0 : pointer.x * 0.75;
      const py = isPortrait ? 0 : pointer.y * 0.38;

      targetPos.current.set(px, desiredY + py, desiredZ);
      lookTarget.current.set(0, lookY, lookZ);

      // Update active scene badge smoothly
      const nextScene = p < 0.24 ? 1 : p < 0.52 ? 2 : p < 0.78 ? 3 : 4;
      if (nextScene !== lastSceneRef.current) {
        lastSceneRef.current = nextScene;
        onSceneChange?.(nextScene);
      }
    } else {
      // Scene 05: Glide smoothly THROUGH the Golden Portal into BabyCloudCradle
      portalTimerRef.current += delta;
      const finalZ = isPortrait ? 2.5 : 1.7;
      targetPos.current.set(pointer.x * 0.25, 2.25 + pointer.y * 0.15, finalZ);
      lookTarget.current.set(0, 2.1, -1.8);

      if (portalTimerRef.current >= 1.75 && !insideCalledRef.current) {
        insideCalledRef.current = true;
        onInsidePortal?.();
      }
    }

    const lerpRate = Math.min(1, delta * (portalActivated ? 2.2 : 4.5));
    camera.position.lerp(targetPos.current, lerpRate);
    camera.lookAt(lookTarget.current);
  });

  return null;
}
