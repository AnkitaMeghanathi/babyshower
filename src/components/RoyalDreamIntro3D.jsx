import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";

/**
 * Continuous 5-Scene Three.js + GSAP 3D Fantasy Opening World:
 * Scene 01: Midnight-to-dawn sky, twinkling stars, glowing moon & moving clouds
 * Scene 02: Camera glides through royal garden with pastel flowers & 3D butterflies
 * Scene 03: Enormous ivory & champagne-gold fairytale palace, stairs, fountains, chandelier
 * Scene 04: Camera approaches gigantic 3D carved palace doors & velvet curtains
 * Scene 05: On UNLOCK THE MAGIC, doors & curtains open, petals rush camera, camera flies inside palace
 */
export default function RoyalDreamIntro3D({
  unlockTriggered,
  onSceneUpdate,
  onReadyForUnlock,
  onUnlockAnimationDone,
  onWebglFallback
}) {
  const mountRef = useRef(null);
  const unlockActionRef = useRef(null);
  const hasUnlockedRef = useRef(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      onReadyForUnlock?.();
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance"
      });
    } catch {
      setFailed(true);
      onWebglFallback?.();
      return;
    }

    const scene = new THREE.Scene();
    const skyState = {
      r: 0.04,
      g: 0.08,
      b: 0.19
    };
    const fogColor = new THREE.Color(skyState.r, skyState.g, skyState.b);
    scene.background = fogColor;
    scene.fog = new THREE.FogExp2(fogColor.getHex(), 0.028);

    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 110);
    camera.position.set(0, 2.2, 26);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // =========================================================
    // LIGHTING
    // =========================================================
    const hemiLight = new THREE.HemisphereLight(0xc9d6ff, 0x3b2c44, 0.75);
    scene.add(hemiLight);

    const moonDirLight = new THREE.DirectionalLight(0xffe9c4, 1.1);
    moonDirLight.position.set(-4, 14, -10);
    moonDirLight.castShadow = true;
    moonDirLight.shadow.mapSize.set(1024, 1024);
    scene.add(moonDirLight);

    const palaceWarmLight = new THREE.PointLight(0xffd785, 2.4, 24);
    palaceWarmLight.position.set(0, 3.8, 2.5);
    scene.add(palaceWarmLight);

    const interiorPortalLight = new THREE.PointLight(0xffe79e, 0.4, 18);
    interiorPortalLight.position.set(0, 1.8, -1.8);
    scene.add(interiorPortalLight);

    // Shared Materials
    const ivoryMat = new THREE.MeshStandardMaterial({
      color: 0xfdf7ec,
      roughness: 0.36,
      metalness: 0.05
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd9b14a,
      roughness: 0.25,
      metalness: 0.82,
      emissive: 0x6e4e10,
      emissiveIntensity: 0.18
    });
    const velvetMat = new THREE.MeshStandardMaterial({
      color: 0x9e3b5a,
      roughness: 0.88,
      metalness: 0.04
    });
    const blushFlowerMat = new THREE.MeshStandardMaterial({
      color: 0xf7bfd0,
      roughness: 0.65
    });
    const peachFlowerMat = new THREE.MeshStandardMaterial({
      color: 0xfcd7be,
      roughness: 0.65
    });
    const foliageMat = new THREE.MeshStandardMaterial({
      color: 0x456b5e,
      roughness: 0.82
    });
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xfff8f2,
      roughness: 0.94,
      transparent: true,
      opacity: 0.88
    });

    // =========================================================
    // SCENE 01: STARS, GOLDEN DUST, GLOWING MOON & CLOUDS
    // =========================================================
    const starCount = 340;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 46;
      starPos[i * 3 + 1] = 2 + Math.random() * 22;
      starPos[i * 3 + 2] = 26 - Math.random() * 68;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xfff1b8,
      size: 0.14,
      transparent: true,
      opacity: 0.0
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // Glowing Moon
    const moonGroup = new THREE.Group();
    moonGroup.position.set(0, 7.6, -28);
    const moonCore = new THREE.Mesh(
      new THREE.SphereGeometry(2.6, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0xfff4cf })
    );
    moonGroup.add(moonCore);

    const moonHalo = new THREE.Mesh(
      new THREE.SphereGeometry(3.8, 28, 28),
      new THREE.MeshBasicMaterial({
        color: 0xffe49c,
        transparent: true,
        opacity: 0.22
      })
    );
    moonGroup.add(moonHalo);

    // Volumetric-style Moon Light Rays
    const rayMat = new THREE.MeshBasicMaterial({
      color: 0xffe9aa,
      transparent: true,
      opacity: 0.09,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const moonRays = new THREE.Mesh(new THREE.ConeGeometry(8.5, 22, 24, 1, true), rayMat);
    moonRays.position.set(0, -6.5, 5);
    moonRays.rotation.x = Math.PI * 0.08;
    moonGroup.add(moonRays);
    scene.add(moonGroup);

    // Drifting Clouds Layer
    const clouds = [];
    const cloudLocations = [
      [-6.5, 6.2, -21, 1.5],
      [6.2, 6.8, -20, 1.4],
      [-1.8, 5.4, -22, 1.25],
      [-8.2, 3.8, -6, 1.8],
      [8.2, 4.0, -6, 1.8],
      [-6.5, 1.2, 1, 1.3],
      [6.5, 1.2, 1, 1.3]
    ];
    cloudLocations.forEach(([cx, cy, cz, scale], idx) => {
      const cGroup = new THREE.Group();
      cGroup.position.set(cx, cy, cz);
      [
        [0, 0, 0, 1.6, 0.72, 1.1],
        [-1.2, -0.15, 0.1, 1.1, 0.58, 0.9],
        [1.25, -0.12, 0.1, 1.15, 0.58, 0.9]
      ].forEach(([px, py, pz, sx, sy, sz]) => {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 18), cloudMat);
        puff.position.set(px, py, pz);
        puff.scale.set(sx * scale, sy * scale, sz * scale);
        cGroup.add(puff);
      });
      scene.add(cGroup);
      clouds.push({ group: cGroup, baseX: cx, phase: idx * 0.9 });
    });

    // =========================================================
    // SCENE 02: ROYAL GARDEN PATHWAY, FLOWERS & 3D BUTTERFLIES
    // =========================================================
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 90),
      new THREE.MeshStandardMaterial({ color: 0xf4e8e3, roughness: 0.92 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -0.2, 4);
    ground.receiveShadow = true;
    scene.add(ground);

    const pathway = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.08, 34),
      ivoryMat
    );
    pathway.position.set(0, -0.15, 16);
    pathway.receiveShadow = true;
    scene.add(pathway);

    // Pastel Rose Bushes & Golden Garden Lanterns along z: 22 -> 6
    for (let z = 22; z >= 7; z -= 3.2) {
      [-2.5, 2.5].forEach((sideX, sIdx) => {
        const bush = new THREE.Group();
        bush.position.set(sideX + (sIdx === 0 ? -0.3 : 0.3), 0.25, z);

        const shrub = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 1), foliageMat);
        shrub.scale.set(1.2, 0.85, 1.1);
        bush.add(shrub);

        for (let b = 0; b < 5; b++) {
          const blossom = new THREE.Mesh(
            new THREE.SphereGeometry(0.16, 10, 10),
            b % 2 === 0 ? blushFlowerMat : peachFlowerMat
          );
          blossom.position.set(
            Math.cos(b * 1.3) * 0.52,
            0.2 + (b % 3) * 0.16,
            Math.sin(b * 1.3) * 0.48
          );
          bush.add(blossom);
        }
        scene.add(bush);

        // Golden Pathway Lantern
        if (Math.round(z) % 2 === 0) {
          const post = new THREE.Mesh(
            new THREE.CylinderGeometry(0.05, 0.08, 1.35, 10),
            goldMat
          );
          post.position.set(sideX * 0.82, 0.5, z + 1.2);
          scene.add(post);

          const orb = new THREE.Mesh(
            new THREE.SphereGeometry(0.14, 12, 12),
            new THREE.MeshBasicMaterial({ color: 0xffe9a3 })
          );
          orb.position.set(sideX * 0.82, 1.24, z + 1.2);
          scene.add(orb);
        }
      });
    }

    // 3D Animated Butterflies
    const butterflies = [];
    for (let i = 0; i < 8; i++) {
      const bGroup = new THREE.Group();
      const bx = (i % 2 === 0 ? -1 : 1) * (1.0 + (i % 3) * 0.75);
      const by = 1.2 + (i % 3) * 0.55;
      const bz = 21 - i * 2.1;
      bGroup.position.set(bx, by, bz);

      const wingGeo = new THREE.PlaneGeometry(0.24, 0.32);
      const wingMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xf8c6d8 : 0xffe69c,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.92
      });
      const leftWing = new THREE.Mesh(wingGeo, wingMat);
      leftWing.position.x = -0.12;
      const rightWing = new THREE.Mesh(wingGeo, wingMat);
      rightWing.position.x = 0.12;
      bGroup.add(leftWing, rightWing);

      scene.add(bGroup);
      butterflies.push({
        group: bGroup,
        leftWing,
        rightWing,
        basePos: new THREE.Vector3(bx, by, bz),
        phase: i * 0.85
      });
    }

    // =========================================================
    // SCENE 03 & 04: GRAND FAIRYTALE PALACE, FOUNTAINS, DOORS & CURTAINS
    // =========================================================
    const palaceGroup = new THREE.Group();
    scene.add(palaceGroup);

    // Grand Marble Staircase
    for (let s = 0; s < 5; s++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(5.8 + s * 0.65, 0.2, 1.4 + s * 0.55),
        ivoryMat
      );
      step.position.set(0, -0.15 + (4 - s) * 0.18, 0.9 + s * 0.45);
      step.receiveShadow = true;
      palaceGroup.add(step);

      const carpet = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 0.21, 1.45 + s * 0.55),
        velvetMat
      );
      carpet.position.set(0, -0.145 + (4 - s) * 0.18, 0.9 + s * 0.45);
      palaceGroup.add(carpet);
    }

    // Palace Main Facade & Side Wings
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(5.5, 6.2, 2.2), ivoryMat);
    leftWall.position.set(-4.2, 3.0, -0.4);
    palaceGroup.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(5.5, 6.2, 2.2), ivoryMat);
    rightWall.position.set(4.2, 3.0, -0.4);
    palaceGroup.add(rightWall);

    const upperArchBeam = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.4, 2.2), ivoryMat);
    upperArchBeam.position.set(0, 5.1, -0.4);
    palaceGroup.add(upperArchBeam);

    // Grand Central Dome & Side Spires
    const mainDome = new THREE.Mesh(
      new THREE.SphereGeometry(2.2, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.55),
      ivoryMat
    );
    mainDome.position.set(0, 6.2, -0.6);
    palaceGroup.add(mainDome);

    const domeSpire = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.4, 14), goldMat);
    domeSpire.position.set(0, 8.6, -0.6);
    palaceGroup.add(domeSpire);

    [-4.6, 4.6].forEach((tx) => {
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 7.2, 20), ivoryMat);
      tower.position.set(tx, 3.5, -0.3);
      palaceGroup.add(tower);

      const towerDome = new THREE.Mesh(new THREE.ConeGeometry(1.15, 2.1, 20), goldMat);
      towerDome.position.set(tx, 8.1, -0.3);
      palaceGroup.add(towerDome);
    });

    // Fluted Golden-Capped Portico Pillars
    [-1.95, 1.95, -3.4, 3.4].forEach((px) => {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 4.6, 20), ivoryMat);
      pillar.position.set(px, 2.8, 0.95);
      palaceGroup.add(pillar);

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.25, 0.28, 20), goldMat);
      cap.position.set(px, 5.15, 0.95);
      palaceGroup.add(cap);

      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.28, 20), goldMat);
      base.position.set(px, 0.65, 0.95);
      palaceGroup.add(base);
    });

    // Glowing Crystal Chandelier Inside Palace Portico
    const chandelier = new THREE.Group();
    chandelier.position.set(0, 3.85, -1.2);
    const chRing = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.04, 10, 28), goldMat);
    chRing.rotation.x = Math.PI / 2;
    chandelier.add(chRing);
    const chCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 0),
      new THREE.MeshBasicMaterial({ color: 0xfff6cf })
    );
    chCore.position.y = -0.22;
    chandelier.add(chCore);
    palaceGroup.add(chandelier);

    // Radiant Palace Interior Backdrop (visible as doors open!)
    const interiorGlowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 4.5),
      new THREE.MeshBasicMaterial({ color: 0xfff3d4 })
    );
    interiorGlowPlane.position.set(0, 2.3, -2.9);
    palaceGroup.add(interiorGlowPlane);

    // Twin Royal Courtyard Fountains
    const fountainDroplets = [];
    [-3.6, 3.6].forEach((fx) => {
      const fountain = new THREE.Group();
      fountain.position.set(fx, 0, 5.2);

      const basin = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.85, 0.42, 24), ivoryMat);
      basin.position.y = 0.2;
      fountain.add(basin);

      const water = new THREE.Mesh(
        new THREE.CylinderGeometry(0.92, 0.92, 0.08, 24),
        new THREE.MeshBasicMaterial({ color: 0xd8eefc })
      );
      water.position.y = 0.4;
      fountain.add(water);

      const tier = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.85, 16), goldMat);
      tier.position.y = 0.72;
      fountain.add(tier);

      for (let d = 0; d < 8; d++) {
        const drop = new THREE.Mesh(
          new THREE.SphereGeometry(0.055, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 })
        );
        fountain.add(drop);
        fountainDroplets.push({ mesh: drop, angle: (d / 8) * Math.PI * 2, phase: d * 0.4 });
      }

      palaceGroup.add(fountain);
    });

    // =========================================================
    // GIGANTIC 3D CARVED ROYAL DOUBLE DOORS + VELVET CURTAINS
    // =========================================================
    const buildDoorLeaf = (isLeft) => {
      const pivot = new THREE.Group();
      pivot.position.set(isLeft ? -1.48 : 1.48, 2.25, 0.65);

      const leafOffset = isLeft ? 0.74 : -0.74;
      const panel = new THREE.Mesh(new THREE.BoxGeometry(1.46, 3.45, 0.14), ivoryMat);
      panel.position.x = leafOffset;
      panel.castShadow = true;
      pivot.add(panel);

      // Gold Recessed Molding Frame
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.24, 3.12, 0.16), goldMat);
      frame.position.x = leafOffset;
      pivot.add(frame);

      const innerIvory = new THREE.Mesh(new THREE.BoxGeometry(1.12, 2.98, 0.175), ivoryMat);
      innerIvory.position.x = leafOffset;
      pivot.add(innerIvory);

      // Carved Gold Medallion & Ring Handle
      const medallion = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.19, 24), goldMat);
      medallion.rotation.x = Math.PI / 2;
      medallion.position.set(leafOffset, 0.15, 0);
      pivot.add(medallion);

      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.032, 10, 22), goldMat);
      handle.position.set(isLeft ? 1.24 : -1.24, -0.15, 0.12);
      pivot.add(handle);

      return pivot;
    };

    const leftDoorPivot = buildDoorLeaf(true);
    const rightDoorPivot = buildDoorLeaf(false);
    palaceGroup.add(leftDoorPivot, rightDoorPivot);

    // 3D Pleated Velvet Curtains (Paldas)
    const buildVelvetCurtain = (isLeft) => {
      const cGroup = new THREE.Group();
      cGroup.position.set(isLeft ? -1.42 : 1.42, 2.32, 0.92);
      for (let f = 0; f < 4; f++) {
        const fold = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 3.65, 16), velvetMat);
        fold.position.x = (isLeft ? 1 : -1) * (f * 0.22 - 0.12);
        cGroup.add(fold);
      }
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.65, 0.25), goldMat);
      trim.position.x = isLeft ? 0.62 : -0.62;
      cGroup.add(trim);
      return cGroup;
    };

    const leftCurtain = buildVelvetCurtain(true);
    const rightCurtain = buildVelvetCurtain(false);
    palaceGroup.add(leftCurtain, rightCurtain);

    // =========================================================
    // FLYING ROSE PETALS FOR SCENE 05
    // =========================================================
    const rushPetals = [];
    const petalGeo = new THREE.PlaneGeometry(0.14, 0.18);
    const petalMat = new THREE.MeshBasicMaterial({
      color: 0xf7b9cc,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0
    });
    for (let i = 0; i < 65; i++) {
      const p = new THREE.Mesh(petalGeo, petalMat);
      p.position.set(
        (Math.random() - 0.5) * 3.6,
        0.8 + Math.random() * 2.4,
        -1.5 - Math.random() * 2.2
      );
      p.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      scene.add(p);
      rushPetals.push({
        mesh: p,
        speedZ: 3.5 + Math.random() * 4.5,
        spin: (Math.random() - 0.5) * 4
      });
    }

    // =========================================================
    // RESPONSIVE SIZING & MOUSE PARALLAX
    // =========================================================
    let isPortrait = false;
    const updateSize = () => {
      const w = Math.max(260, container.clientWidth);
      const h = Math.max(320, container.clientHeight);
      camera.aspect = w / h;
      isPortrait = camera.aspect < 0.75;
      camera.fov = isPortrait ? 56 : 46;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const pointerOffset = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      if (window.matchMedia("(pointer: coarse)").matches) return;
      pointerOffset.x = (e.clientX / window.innerWidth - 0.5) * 0.55;
      pointerOffset.y = (e.clientY / window.innerHeight - 0.5) * 0.24;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // =========================================================
    // GSAP CINEMATIC CAMERA TIMELINE (SCENES 01 -> 04)
    // =========================================================
    const camAnchor = { x: 0, y: 3.4, z: 26, lookY: 4.5 };

    const introTl = gsap.timeline();
    // Scene 01: Stars fade in, sky shifts midnight -> twilight
    introTl
      .call(() => onSceneUpdate?.(1))
      .to(starMat, { opacity: 0.95, duration: 1.4, ease: "power2.out" }, 0)
      .to(
        skyState,
        {
          r: 0.24,
          g: 0.17,
          b: 0.34,
          duration: 2.6,
          ease: "sine.inOut",
          onUpdate: () => {
            fogColor.setRGB(skyState.r, skyState.g, skyState.b);
            scene.background = fogColor;
            scene.fog.color.copy(fogColor);
          }
        },
        0.5
      )
      // Scene 02: Glide through royal garden
      .call(() => onSceneUpdate?.(2), null, 2.5)
      .to(
        camAnchor,
        {
          z: 14.5,
          y: 2.2,
          lookY: 2.8,
          duration: 2.8,
          ease: "power2.inOut"
        },
        2.4
      )
      .to(
        skyState,
        {
          r: 0.92,
          g: 0.78,
          b: 0.84,
          duration: 2.8,
          ease: "sine.inOut",
          onUpdate: () => {
            fogColor.setRGB(skyState.r, skyState.g, skyState.b);
            scene.background = fogColor;
            scene.fog.color.copy(fogColor);
          }
        },
        2.8
      )
      // Scene 03: Reveal Grand Royal Palace
      .call(() => onSceneUpdate?.(3), null, 5.0)
      .to(
        camAnchor,
        {
          z: 6.4,
          y: 2.0,
          lookY: 2.5,
          duration: 2.2,
          ease: "power2.inOut"
        },
        5.0
      )
      // Scene 04: Approach gigantic palace doors & velvet curtains
      .call(() => onSceneUpdate?.(4), null, 7.0)
      .to(
        camAnchor,
        {
          z: isPortrait ? 4.4 : 3.55,
          y: 1.95,
          lookY: 2.15,
          duration: 1.7,
          ease: "power3.out"
        },
        7.0
      )
      .call(() => onReadyForUnlock?.(), null, 8.2);

    // Scene 05: Imperative Unlock Timeline
    let unlockTl = null;
    let petalsActive = false;
    unlockActionRef.current = () => {
      if (hasUnlockedRef.current) return;
      hasUnlockedRef.current = true;
      petalsActive = true;

      unlockTl = gsap.timeline({
        onComplete: () => {
          onUnlockAnimationDone?.();
        }
      });

      unlockTl
        .to(interiorPortalLight, { intensity: 4.5, duration: 0.8 }, 0)
        .to(
          leftDoorPivot.rotation,
          { y: -Math.PI * 0.65, duration: 1.45, ease: "power3.inOut" },
          0.25
        )
        .to(
          rightDoorPivot.rotation,
          { y: Math.PI * 0.65, duration: 1.45, ease: "power3.inOut" },
          0.25
        )
        .to(
          leftCurtain.position,
          { x: -2.65, duration: 1.2, ease: "power2.inOut" },
          0.65
        )
        .to(
          rightCurtain.position,
          { x: 2.65, duration: 1.2, ease: "power2.inOut" },
          0.65
        )
        .to(
          petalMat,
          { opacity: 0.92, duration: 0.4 },
          0.75
        )
        .to(
          camAnchor,
          {
            z: -1.6,
            y: 2.05,
            lookY: 2.1,
            duration: 1.5,
            ease: "power2.in"
          },
          1.15
        );
    };

    // =========================================================
    // RENDER LOOP
    // =========================================================
    let frameId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();

      // Smooth camera + mouse parallax
      camera.position.x += (camAnchor.x + pointerOffset.x - camera.position.x) * 0.08;
      camera.position.y += (camAnchor.y + pointerOffset.y - camera.position.y) * 0.08;
      camera.position.z = camAnchor.z;
      camera.lookAt(0, camAnchor.lookY, -6);

      // Drift clouds
      clouds.forEach((c) => {
        c.group.position.x = c.baseX + Math.sin(t * 0.28 + c.phase) * 0.55;
      });

      // Flap & float 3D butterflies
      butterflies.forEach((b) => {
        const flap = Math.sin(t * 9.5 + b.phase) * 0.72;
        b.leftWing.rotation.y = flap;
        b.rightWing.rotation.y = -flap;
        b.group.position.y = b.basePos.y + Math.sin(t * 2.1 + b.phase) * 0.25;
        b.group.position.x = b.basePos.x + Math.cos(t * 1.4 + b.phase) * 0.25;
      });

      // Animate fountain droplets
      fountainDroplets.forEach((d) => {
        const cycle = (t * 1.6 + d.phase) % 1;
        d.mesh.position.set(
          Math.cos(d.angle) * cycle * 0.58,
          0.95 + Math.sin(cycle * Math.PI) * 0.65 - cycle * 0.45,
          Math.sin(d.angle) * cycle * 0.58
        );
      });

      // Rotate chandelier gently
      chandelier.rotation.y = t * 0.25;

      // Scene 05: Rush petals toward camera
      if (petalsActive) {
        rushPetals.forEach((rp) => {
          rp.mesh.position.z += rp.speedZ * dt;
          rp.mesh.rotation.x += rp.spin * dt;
          rp.mesh.rotation.z += rp.spin * dt;
          if (rp.mesh.position.z > camera.position.z + 1) {
            rp.mesh.position.z = -2.0;
          }
        });
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      introTl.kill();
      unlockTl?.kill();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    if (unlockTriggered && unlockActionRef.current) {
      unlockActionRef.current();
    }
  }, [unlockTriggered]);

  if (failed) return null;

  return (
    <div
      ref={mountRef}
      className="dream-intro-3d-canvas"
      aria-hidden="true"
    />
  );
}
