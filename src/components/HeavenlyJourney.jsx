import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Music2, Sparkles } from "lucide-react";
import { eventConfig } from "../config/eventConfig";
import { CloudClusterSVG } from "./DivineArt";
import LanguageSwitcher from "./LanguageSwitcher";
import MusicPlayer from "./MusicPlayer";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function HeavenlyJourney({
  lang,
  setLang,
  t,
  isMusicPlaying,
  onToggleMusic,
  onPortalEntered,
  onSkipIntro
}) {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const masterLayerRef = useRef(null);
  const leftWingRef = useRef(null);
  const rightWingRef = useRef(null);
  const stairStepsRef = useRef(null);
  const cloudLeftRef = useRef(null);
  const cloudRightRef = useRef(null);
  const portalGlowRef = useRef(null);
  const portalFlashRef = useRef(null);
  const title1Ref = useRef(null);
  const title2Ref = useRef(null);
  const scrollHintRef = useRef(null);
  const completedRef = useRef(false);

  const [reducedMotion, setReducedMotion] = useState(false);

  const starsAndDust = useMemo(
    () =>
      Array.from({ length: 28 }, (_, idx) => ({
        id: idx,
        left: `${4 + ((idx * 3.5) % 92)}%`,
        top: `${5 + ((idx * 7.1) % 85)}%`,
        delay: `${(idx * 0.35) % 5}s`,
        duration: `${3.5 + (idx % 4) * 1.4}s`,
        isStar: idx % 3 === 0
      })),
    []
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: () => (window.innerWidth < 768 ? "+=1900" : "+=2700"),
          pin: true,
          scrub: 1.05,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (self.progress >= 0.965 && !completedRef.current) {
              completedRef.current = true;
              onPortalEntered?.();
            }
          }
        }
      });

      // Layer 1: Master Heavenly Staircase moves forward toward portal arch center (50% 34%)
      tl.to(
        masterLayerRef.current,
        {
          scale: 2.15,
          yPercent: 14,
          ease: "power1.inOut",
          duration: 1
        },
        0
      )
        // Layer 2: Angels, floating domes & celestial orbs separate outward with faster parallax
        .to(
          leftWingRef.current,
          {
            xPercent: -38,
            yPercent: 8,
            scale: 2.55,
            opacity: 0,
            ease: "power1.in",
            duration: 0.85
          },
          0
        )
        .to(
          rightWingRef.current,
          {
            xPercent: 38,
            yPercent: 8,
            scale: 2.55,
            opacity: 0,
            ease: "power1.in",
            duration: 0.85
          },
          0
        )
        // Layer 3: 3D Perspective Staircase glints travel underneath the camera
        .to(
          stairStepsRef.current,
          {
            yPercent: 72,
            scale: 1.65,
            opacity: 0.15,
            ease: "none",
            duration: 0.9
          },
          0
        )
        // Layer 4: Foreground Clouds part gracefully outward
        .to(
          cloudLeftRef.current,
          {
            xPercent: -55,
            yPercent: 16,
            scale: 1.35,
            opacity: 0,
            ease: "power1.inOut",
            duration: 0.82
          },
          0
        )
        .to(
          cloudRightRef.current,
          {
            xPercent: 55,
            yPercent: 16,
            scale: 1.35,
            opacity: 0,
            ease: "power1.inOut",
            duration: 0.82
          },
          0
        )
        // Typography Sequencing:
        // "Somewhere Between Heaven and Dreams..." -> fades out by 35%
        .to(
          title1Ref.current,
          {
            opacity: 0,
            y: -26,
            scale: 1.04,
            duration: 0.22,
            ease: "power2.in"
          },
          0.2
        )
        // "A Little Miracle Is Waiting For You" -> illuminates 32% -> 72%
        .fromTo(
          title2Ref.current,
          { opacity: 0, y: 24, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.2, ease: "power2.out" },
          0.32
        )
        .to(
          title2Ref.current,
          { opacity: 0, y: -22, scale: 1.05, duration: 0.18, ease: "power2.in" },
          0.66
        )
        // Scroll indicator fades out halfway through the climb
        .to(
          scrollHintRef.current,
          { opacity: 0, y: 12, duration: 0.18 },
          0.55
        )
        // Layer 5: Portal Radiance expands & white-gold transition fills viewport (70% -> 100%)
        .to(
          portalGlowRef.current,
          {
            scale: 3.4,
            opacity: 0.95,
            duration: 0.45,
            ease: "power2.in"
          },
          0.48
        )
        .to(
          portalFlashRef.current,
          {
            opacity: 1,
            scale: 1.35,
            duration: 0.28,
            ease: "power2.in"
          },
          0.74
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [onPortalEntered]);

  const handleEnableSound = () => {
    if (!isMusicPlaying) {
      onToggleMusic?.();
    }
  };

  return (
    <section
      ref={sectionRef}
      className="heavenly-journey-section"
      aria-label={t.opening.topBlessing}
    >
      <div ref={pinRef} className="heavenly-pin-viewport">
        {/* Top Floating Controls: Sound, Language & Skip » */}
        <div className="opening-top-bar dream-top-bar">
          {!isMusicPlaying ? (
            <button
              type="button"
              className="piano-ambience-pill"
              onClick={handleEnableSound}
            >
              <Music2 size={13} />
              <span>{t.opening.soundPrompt}</span>
            </button>
          ) : (
            <MusicPlayer
              isPlaying={isMusicPlaying}
              onToggle={onToggleMusic}
              labels={t.music}
              compact
            />
          )}

          <div className="dream-top-right">
            <LanguageSwitcher lang={lang} onChange={setLang} variant="dark" />
            <button
              type="button"
              className="skip-intro-btn"
              onClick={onSkipIntro}
            >
              <span>{t.opening.skipIntro}</span>
            </button>
          </div>
        </div>

        {/* 3D Perspective Multi-Layer Staircase Stage */}
        <div className="heavenly-3d-stage">
          {/* Layer 1: Primary Full-Screen Uploaded Heavenly Staircase Artwork */}
          <div ref={masterLayerRef} className="heavenly-master-layer">
            <img
              src={eventConfig.images.royalPortalEntrance}
              alt="Heavenly golden staircase ascending toward a glowing fairytale portal in the clouds"
              className="heavenly-master-img"
            />
          </div>

          {/* Layer 2: Feathered Left & Right Parallax Depth Wings (Angels, Domes & Orbs) */}
          <div ref={leftWingRef} className="heavenly-wing wing-left" aria-hidden="true">
            <img
              src={eventConfig.images.royalPortalEntrance}
              alt=""
              className="wing-img wing-img-left"
            />
            <span className="celestial-orb orb-left" />
          </div>

          <div ref={rightWingRef} className="heavenly-wing wing-right" aria-hidden="true">
            <img
              src={eventConfig.images.royalPortalEntrance}
              alt=""
              className="wing-img wing-img-right"
            />
            <span className="celestial-orb orb-right" />
          </div>

          {/* Layer 3: 3D Tilted Stair-Step Light Plane for Forward Climbing Illusion */}
          <div ref={stairStepsRef} className="heavenly-stair-corridor" aria-hidden="true">
            {Array.from({ length: 8 }).map((_, idx) => (
              <span
                key={idx}
                className="stair-light-rung"
                style={{ "--step-idx": idx }}
              />
            ))}
          </div>

          {/* Layer 4: Drifting Foreground Clouds */}
          <div ref={cloudLeftRef} className="heavenly-fg-cloud fg-cloud-left" aria-hidden="true">
            <CloudClusterSVG width={340} />
          </div>
          <div ref={cloudRightRef} className="heavenly-fg-cloud fg-cloud-right" aria-hidden="true">
            <CloudClusterSVG width={340} />
          </div>

          {/* Twinkling Stars & Magical Golden Dust */}
          <div className="heavenly-dust-field" aria-hidden="true">
            {starsAndDust.map((p) => (
              <span
                key={p.id}
                className={`heavenly-spark ${p.isStar ? "star-glint" : "gold-mote"}`}
                style={{
                  left: p.left,
                  top: p.top,
                  animationDelay: p.delay,
                  animationDuration: p.duration
                }}
              />
            ))}
          </div>

          {/* Layer 5: Portal Radiance & Dimension Light Flash */}
          <div ref={portalGlowRef} className="heavenly-portal-glow" aria-hidden="true" />
          <div ref={portalFlashRef} className="heavenly-portal-flash" aria-hidden="true" />
        </div>

        {/* Intro Typography Overlay */}
        <div className="heavenly-typography-hud">
          <div ref={title1Ref} className="heavenly-title-block block-primary">
            <span className="dream-chapter-kicker">
              <Sparkles size={11} /> {t.opening.topBlessing}
            </span>
            <h1 className="heavenly-serif-title">{t.opening.dreamLine1}</h1>
          </div>

          <div
            ref={title2Ref}
            className="heavenly-title-block block-secondary"
            style={{ opacity: reducedMotion ? 1 : 0 }}
          >
            <h2 className="heavenly-serif-subtitle">{t.opening.dreamLine2}</h2>
          </div>

          {reducedMotion && (
            <div className="reduced-motion-enter">
              <MagneticButton
                className="royal-open-palace-btn"
                onClick={onPortalEntered}
              >
                <span>{t.opening.reducedEnterBtn}</span>
              </MagneticButton>
            </div>
          )}
        </div>

        {/* Delicate Floating Scroll Indicator */}
        {!reducedMotion && (
          <div ref={scrollHintRef} className="heavenly-scroll-indicator">
            <span>{t.opening.scrollPrompt}</span>
            <span className="scroll-float-arrow">
              <ArrowDown size={15} />
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
