import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Sparkles, RotateCcw } from "lucide-react";
import { eventConfig } from "../config/eventConfig";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scene 05 — A LITTLE LIFE, A WHOLE UNIVERSE
 * Immersive dark burgundy & warm rose-gold celestial sanctuary surrounding the
 * supplied mother-and-baby womb portrait (/images/babymother.png).
 */
export default function LittleUniverseScene({ lang, t }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const backdropFadeRef = useRef(null);
  const nebulaRef = useRef(null);
  const raysRef = useRef(null);
  const ringsRef = useRef(null);
  const imageStageRef = useRef(null);
  const imageScrollRef = useRef(null);
  const imageCameraRef = useRef(null);
  const headerRef = useRef(null);
  const footerCaptionRef = useRef(null);

  const revealTlRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const cosmosStateRef = useRef({
    starOpacity: 1,
    nebulaGlow: 1,
    orbitRadiusScale: 1,
    scrollZoom: 0
  });

  const [replaySeed, setReplaySeed] = useState(0);

  const copy = t?.scene05 || {
    kicker: "SCENE 05 · CELESTIAL SANCTUARY",
    title: "A LITTLE LIFE, A WHOLE UNIVERSE",
    subtitle: "Before the world meets you, you are already our entire universe.",
    poeticLine:
      "Cradled within a mother's heartbeat, glowing beneath a sky of endless love and golden stars.",
    replayBtn: "Replay Reveal"
  };

  // Interactive mouse / pointer parallax (subtle, desktop & touch-friendly)
  const handlePointerMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current.tx = Math.max(-1, Math.min(1, nx));
    pointerRef.current.ty = Math.max(-1, Math.min(1, ny));
  };

  const handlePointerLeave = () => {
    pointerRef.current.tx = 0;
    pointerRef.current.ty = 0;
  };

  // High-DPI Cosmic Canvas: twinkling stars, delicate constellations, golden nebula,
  // soft diagonal light rays, and orbiting cosmic dust around the center.
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    // Seed deterministic twinkling stars across the cosmos
    const stars = Array.from({ length: 135 }, (_, i) => {
      const seed1 = ((i * 73 + 19) % 1000) / 1000;
      const seed2 = ((i * 197 + 43) % 1000) / 1000;
      const seed3 = ((i * 311 + 87) % 1000) / 1000;
      return {
        nx: seed1,
        ny: seed2,
        r: 0.7 + seed3 * 2.1,
        speed: 0.9 + seed2 * 2.4,
        phase: seed1 * Math.PI * 2,
        depth: 0.35 + seed3 * 0.85,
        isRose: i % 5 === 0
      };
    });

    // Delicate constellation clusters (peripheral normalized coordinates so baby remains clear)
    const constellations = [
      [
        [0.09, 0.22],
        [0.14, 0.16],
        [0.21, 0.19],
        [0.18, 0.27]
      ],
      [
        [0.78, 0.17],
        [0.84, 0.23],
        [0.91, 0.18],
        [0.88, 0.29]
      ],
      [
        [0.08, 0.74],
        [0.15, 0.8],
        [0.22, 0.75]
      ],
      [
        [0.79, 0.77],
        [0.86, 0.71],
        [0.92, 0.81]
      ]
    ];

    // Golden cosmic particles gently traveling around the womb glow
    const orbitParticles = Array.from({ length: 78 }, (_, i) => {
      const s1 = ((i * 139 + 11) % 1000) / 1000;
      const s2 = ((i * 257 + 53) % 1000) / 1000;
      return {
        angle: (i / 78) * Math.PI * 2 + s1 * 0.4,
        orbitX: 0.24 + s1 * 0.26,
        orbitY: 0.18 + s2 * 0.26,
        speed: (0.045 + s2 * 0.08) * (i % 2 === 0 ? 1 : -0.7),
        size: 1.0 + s1 * 2.5,
        alpha: 0.32 + s2 * 0.58,
        twinkleOffset: s2 * Math.PI * 2
      };
    });

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(420, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    window.addEventListener("resize", resize);

    const startTime = performance.now();

    const drawFrame = (now) => {
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;
      const p = pointerRef.current;
      p.x += (p.tx - p.x) * 0.06;
      p.y += (p.ty - p.y) * 0.06;

      // Apply subtle smooth CSS parallax directly to layered DOM elements
      if (!prefersReducedMotion) {
        if (nebulaRef.current) {
          nebulaRef.current.style.transform = `translate3d(${p.x * -14}px, ${p.y * -10}px, 0)`;
        }
        if (ringsRef.current) {
          ringsRef.current.style.transform = `translate3d(${p.x * 10}px, ${p.y * 8}px, 0)`;
        }
        if (imageStageRef.current) {
          imageStageRef.current.style.transform = `translate3d(${p.x * 8}px, ${p.y * 6}px, 0)`;
        }
      }

      const { starOpacity, nebulaGlow, orbitRadiusScale, scrollZoom } =
        cosmosStateRef.current;
      const zoomFactor = 1 + scrollZoom * 0.06;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5 + p.x * -12;
      const cy = height * 0.52 + p.y * -10;

      // Warm golden nebula bloom behind center
      const nebRadius = Math.max(width, height) * 0.48 * zoomFactor;
      const nebulaGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, nebRadius);
      nebulaGrad.addColorStop(
        0,
        `rgba(255, 206, 146, ${0.26 * nebulaGlow})`
      );
      nebulaGrad.addColorStop(
        0.34,
        `rgba(222, 128, 142, ${0.18 * nebulaGlow})`
      );
      nebulaGrad.addColorStop(
        0.7,
        `rgba(128, 36, 62, ${0.12 * nebulaGlow})`
      );
      nebulaGrad.addColorStop(1, "rgba(25, 6, 14, 0)");
      ctx.fillStyle = nebulaGrad;
      ctx.fillRect(0, 0, width, height);

      // Soft golden diagonal light rays
      if (raysRef.current) {
        raysRef.current.style.opacity = String(0.55 * nebulaGlow);
      }

      // Delicate constellations
      ctx.save();
      ctx.globalAlpha = 0.28 * starOpacity;
      ctx.strokeStyle = "rgba(248, 219, 152, 0.55)";
      ctx.lineWidth = 0.85;
      constellations.forEach((chain, cIdx) => {
        ctx.beginPath();
        chain.forEach(([nx, ny], idx) => {
          const sx = nx * width + p.x * (cIdx % 2 === 0 ? -16 : 16);
          const sy = ny * height + p.y * -12;
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        chain.forEach(([nx, ny], idx) => {
          const sx = nx * width + p.x * (cIdx % 2 === 0 ? -16 : 16);
          const sy = ny * height + p.y * -12;
          ctx.beginPath();
          ctx.arc(sx, sy, idx === 1 ? 2.4 : 1.7, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 236, 185, 0.9)";
          ctx.fill();
        });
      });
      ctx.restore();

      // Twinkling celestial starfield
      stars.forEach((star) => {
        const sx = star.nx * width + p.x * -18 * star.depth;
        const sy = star.ny * height + p.y * -14 * star.depth;
        const twinkle =
          0.42 + 0.58 * (0.5 + 0.5 * Math.sin(elapsed * star.speed + star.phase));
        const alpha = twinkle * starOpacity;
        if (alpha <= 0.02) return;

        ctx.beginPath();
        ctx.arc(sx, sy, star.r, 0, Math.PI * 2);
        ctx.fillStyle = star.isRose
          ? `rgba(255, 208, 218, ${alpha})`
          : `rgba(255, 238, 190, ${alpha})`;
        ctx.fill();

        if (star.r > 2.0) {
          ctx.beginPath();
          ctx.arc(sx, sy, star.r * 3.0, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 224, 160, ${alpha * 0.14})`;
          ctx.fill();
        }
      });

      // Floating golden cosmic dust orbiting softly around the mother & baby sanctuary
      const rxBase = Math.min(width * 0.44, 470) * orbitRadiusScale * zoomFactor;
      const ryBase = Math.min(height * 0.34, 290) * orbitRadiusScale * zoomFactor;

      orbitParticles.forEach((pt) => {
        const theta = pt.angle + elapsed * pt.speed;
        const px = cx + Math.cos(theta) * rxBase * (pt.orbitX / 0.38);
        const py = cy + Math.sin(theta) * ryBase * (pt.orbitY / 0.3);
        const shimmer =
          0.5 + 0.5 * Math.sin(elapsed * 2.1 + pt.twinkleOffset);
        const alpha = pt.alpha * shimmer * starOpacity;
        if (alpha <= 0.02) return;

        const particleGlow = ctx.createRadialGradient(
          px,
          py,
          0,
          px,
          py,
          pt.size * 3.6
        );
        particleGlow.addColorStop(0, `rgba(255, 240, 196, ${alpha})`);
        particleGlow.addColorStop(
          0.45,
          `rgba(245, 196, 128, ${alpha * 0.45})`
        );
        particleGlow.addColorStop(1, "rgba(245, 196, 128, 0)");

        ctx.fillStyle = particleGlow;
        ctx.beginPath();
        ctx.arc(px, py, pt.size * 3.6, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // 7-Step GSAP Entrance Choreography + Scroll Camera Approach
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      cosmosStateRef.current = {
        starOpacity: 1,
        nebulaGlow: 1,
        orbitRadiusScale: 1,
        scrollZoom: 0
      };
      return;
    }

    const ctx = gsap.context(() => {
      // Master entrance timeline (triggered on scroll arrival OR replay)
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" }
      });

      cosmosStateRef.current.starOpacity = 0.08;
      cosmosStateRef.current.nebulaGlow = 0.08;
      cosmosStateRef.current.orbitRadiusScale = 0.85;

      tl.fromTo(
        backdropFadeRef.current,
        { opacity: 0.4 },
        { opacity: 1, duration: 0.85 },
        0
      )
        .to(
          cosmosStateRef.current,
          { starOpacity: 1, duration: 1.1, ease: "sine.out" },
          0.1
        )
        .to(
          cosmosStateRef.current,
          { nebulaGlow: 1, orbitRadiusScale: 1, duration: 1.35, ease: "power2.out" },
          0.25
        )
        .fromTo(
          nebulaRef.current,
          { opacity: 0, scale: 0.82 },
          { opacity: 1, scale: 1, duration: 1.3 },
          0.2
        )
        .fromTo(
          imageCameraRef.current,
          { opacity: 0, scale: 0.9, y: 26 },
          { opacity: 1, scale: 1, y: 0, duration: 1.35, ease: "power2.out" },
          0.45
        )
        .fromTo(
          ringsRef.current,
          { opacity: 0, scale: 0.84, rotate: -14 },
          { opacity: 1, scale: 1, rotate: 0, duration: 1.4, ease: "power2.out" },
          0.6
        )
        .fromTo(
          headerRef.current,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 1.0 },
          0.8
        )
        .fromTo(
          footerCaptionRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.9 },
          1.0
        );

      revealTlRef.current = tl;

      // Play once when scrolled into view (or immediately if already visible)
      ScrollTrigger.create({
        trigger: section,
        start: "top 82%",
        once: true,
        onEnter: () => tl.play()
      });

      // Fallback timer ensures element never stays invisible if scrolled rapidly
      const safetyTimer = window.setTimeout(() => {
        if (tl.progress() === 0) tl.play();
      }, 1200);

      // Step 7: Smooth scroll-based slow camera approach into the center
      gsap.to(cosmosStateRef.current, {
        scrollZoom: 1,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.15
        }
      });

      gsap.fromTo(
        imageScrollRef.current,
        { scale: 0.97 },
        {
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.25
          }
        }
      );

      return () => {
        window.clearTimeout(safetyTimer);
      };
    }, section);

    return () => ctx.revert();
  }, [replaySeed]);

  const handleReplay = () => {
    if (revealTlRef.current) {
      revealTlRef.current.restart(true);
    } else {
      setReplaySeed((s) => s + 1);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="baby-reveal"
      className="universe-scene05-section"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-labelledby="scene05-heading"
    >
      {/* Smooth Transition Gradient from Ivory Palace into Deep Burgundy Cosmos */}
      <div ref={backdropFadeRef} className="universe-cosmos-bg" aria-hidden="true" />

      {/* Warm Rose-Gold Volumetric Nebula & Soft Golden Light Rays */}
      <div ref={nebulaRef} className="universe-nebula-glow" aria-hidden="true" />
      <div ref={raysRef} className="universe-light-rays" aria-hidden="true" />

      {/* Cosmic Starfield, Constellations & Orbiting Golden Dust Canvas */}
      <canvas ref={canvasRef} className="universe-cosmos-canvas" aria-hidden="true" />

      <div className="universe-scene05-inner">
        {/* Title & Subtitle */}
        <motion.header
          ref={headerRef}
          className="universe-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
        >
          <span className="universe-kicker">
            <Sparkles size={11} className="inline-kicker-star" />
            <span>{copy.kicker}</span>
          </span>

          <h2 id="scene05-heading" className="universe-title">
            {copy.title}
          </h2>

          <p className="universe-subtitle">{copy.subtitle}</p>
        </motion.header>

        {/* Central Immersive Womb Sanctuary — Preserves Original 16:9 Aspect Ratio */}
        <div ref={imageStageRef} className="universe-centerpiece-stage">
          {/* Glowing Circular Energy Rings & Filigree Halo */}
          <div className="universe-rings-anchor" aria-hidden="true">
            <div ref={ringsRef} className="universe-energy-rings">
              <svg viewBox="0 0 600 600" className="energy-rings-svg">
              <defs>
                <radialGradient id="ringGlowGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE8B0" stopOpacity="0.34" />
                  <stop offset="55%" stopColor="#E69EB0" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#3B0F1D" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="goldOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FCE7AA" stopOpacity="0.78" />
                  <stop offset="50%" stopColor="#E5A287" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#FFF4D1" stopOpacity="0.82" />
                </linearGradient>
              </defs>

              <circle cx="300" cy="300" r="285" fill="url(#ringGlowGrad)" />

              <circle
                cx="300"
                cy="300"
                r="268"
                fill="none"
                stroke="url(#goldOrbitGrad)"
                strokeWidth="1.2"
                strokeDasharray="6 10"
                className="orbit-ring orbit-ring-outer"
              />
              <circle
                cx="300"
                cy="300"
                r="236"
                fill="none"
                stroke="rgba(252, 224, 168, 0.35)"
                strokeWidth="1"
                className="orbit-ring orbit-ring-mid"
              />
              <circle
                cx="300"
                cy="300"
                r="204"
                fill="none"
                stroke="rgba(247, 198, 206, 0.28)"
                strokeWidth="0.9"
                strokeDasharray="2 7"
                className="orbit-ring orbit-ring-inner"
              />
              </svg>
            </div>
          </div>

          {/* Mother & Baby Womb Artwork — Natural 16:9, Uncropped, Luminous Frame */}
          <div ref={imageScrollRef} className="universe-womb-scroll-approach">
            <div ref={imageCameraRef} className="universe-womb-camera">
              <div className="universe-womb-halo" aria-hidden="true" />
              <figure className="universe-womb-figure">
                <img
                  src={eventConfig.images.motherBabyWomb}
                  alt={
                    lang === "hi"
                      ? "माँ के आलोकित गर्भ में शांति से सोया हुआ नन्हा शिशु"
                      : "Mother gently cradling her glowing golden womb with her peacefully sleeping baby inside"
                  }
                  className="universe-womb-img"
                  loading="eager"
                  decoding="async"
                />
                <div className="universe-womb-vignette" aria-hidden="true" />
                <div className="universe-womb-rim" aria-hidden="true" />
              </figure>
            </div>
          </div>
        </div>

        {/* Poetic Note & Replay Animation Action */}
        <div ref={footerCaptionRef} className="universe-footer-bar">
          <p className="universe-poetic-note">“{copy.poeticLine}”</p>

          <button
            type="button"
            className="universe-replay-btn"
            onClick={handleReplay}
          >
            <RotateCcw size={14} />
            <span>{copy.replayBtn}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
