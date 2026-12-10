import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { eventConfig } from "../config/eventConfig";
import HeavenlySky from "./HeavenlySky";
import VolumetricClouds from "./VolumetricClouds";
import FloatingKingdom from "./FloatingKingdom";
import RoyalPalace from "./RoyalPalace";
import CelestialStaircase from "./CelestialStaircase";
import GoldenPortal from "./GoldenPortal";
import BabyCloudCradle from "./BabyCloudCradle";
import MagicalParticles from "./MagicalParticles";
import CinematicCamera from "./CinematicCamera";
import InvitationReveal from "./InvitationReveal";
import AudioController from "./AudioController";
import LanguageSwitcher from "./LanguageSwitcher";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function HeavenlyKingdomExperience({
  lang,
  setLang,
  t,
  isMusicPlaying,
  onToggleMusic,
  onOpenStart,
  onEnterFullSite,
  onSkipIntro
}) {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const scrollProgressRef = useRef(0);

  const [scene, setScene] = useState(1);
  const [portalActivated, setPortalActivated] = useState(false);
  const [insidePortal, setInsidePortal] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    // Quick WebGL capability check for graceful mobile/legacy fallback
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") ||
        testCanvas.getContext("webgl") ||
        testCanvas.getContext("experimental-webgl");
      if (!gl) setWebglError(true);
    } catch {
      setWebglError(true);
    }
  }, []);

  // GSAP ScrollTrigger pinning the 3D Heavenly Kingdom canvas during Scenes 01 -> 04
  useEffect(() => {
    if (reducedMotion || webglError || insidePortal) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: () => (window.innerWidth < 768 ? "+=2200" : "+=3000"),
        pin: true,
        scrub: 1.05,
        anticipatePin: 1,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, webglError, insidePortal]);

  const handleActivatePortal = () => {
    if (portalActivated) return;
    setPortalActivated(true);
    onOpenStart?.();

    if (reducedMotion || webglError) {
      setInsidePortal(true);
    }
  };

  const handleReplay = () => {
    setInsidePortal(false);
    setPortalActivated(false);
    setScene(1);
    scrollProgressRef.current = 0;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const sceneCopy = {
    1: { title: t.opening.scene1Title, sub: t.opening.scene1Sub },
    2: { title: t.opening.scene2Title, sub: t.opening.scene2Sub },
    3: { title: t.opening.scene3Title, sub: t.opening.scene3Sub },
    4: { title: t.opening.scene4Title, sub: t.opening.scene4Sub }
  }[scene];

  const showFallback = reducedMotion || webglError;

  return (
    <section
      ref={sectionRef}
      className="heavenly-kingdom-root"
      aria-label={t.opening.topBlessing}
    >
      <div ref={pinRef} className="heavenly-kingdom-pin">
        {/* Top HUD: Optional Piano Ambience, Language & Skip */}
        <div className="opening-top-bar dream-top-bar">
          <AudioController
            isPlaying={isMusicPlaying}
            onToggle={onToggleMusic}
            promptLabel={t.opening.soundPrompt}
            playingLabel={t.music.playingLabel}
            muteLabel={t.music.mute}
            playLabel={t.music.play}
          />

          <div className="dream-top-right">
            <LanguageSwitcher lang={lang} onChange={setLang} variant="light" />
            <button
              type="button"
              className="skip-intro-btn pastel-skip"
              onClick={onSkipIntro}
            >
              <span>{t.opening.skipIntro}</span>
            </button>
          </div>
        </div>

        {/* 3D React Three Fiber World */}
        {!showFallback ? (
          <div className="r3f-kingdom-canvas">
            <Canvas
              shadows
              dpr={[1, 1.5]}
              camera={{ position: [0, 9.2, 44], fov: 46, near: 0.1, far: 160 }}
              onCreated={({ gl }) => {
                gl.setClearColor("#FAF0E8");
              }}
            >
              <Suspense fallback={null}>
                <HeavenlySky />
                <VolumetricClouds portalActivated={portalActivated} />
                <FloatingKingdom />
                <RoyalPalace />
                <CelestialStaircase />
                <GoldenPortal
                  portalActivated={portalActivated}
                  nearPortal={scene === 4}
                  onActivate={handleActivatePortal}
                />
                <BabyCloudCradle visible />
                <MagicalParticles portalActivated={portalActivated} />
                <CinematicCamera
                  scrollProgressRef={scrollProgressRef}
                  portalActivated={portalActivated}
                  onSceneChange={setScene}
                  onInsidePortal={() => setInsidePortal(true)}
                />
              </Suspense>
            </Canvas>
          </div>
        ) : (
          <div className="kingdom-fallback-stage">
            <img
              src={eventConfig.images.royalPortalEntrance}
              alt="Heavenly staircase leading to the golden celestial portal"
              className="kingdom-fallback-img"
            />
          </div>
        )}

        {/* Scene 01 - 04 Poetic HUD Overlay */}
        {!insidePortal && (
          <div className="kingdom-hud-overlay">
            <AnimatePresence mode="wait">
              <motion.div
                key={`scene-${scene}`}
                className="kingdom-scene-banner"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.55 }}
              >
                <span className="kingdom-scene-badge">
                  <Sparkles size={11} /> 0{scene} · {t.opening.topBlessing}
                </span>
                <h1>{sceneCopy.title}</h1>
                <p>{sceneCopy.sub}</p>
              </motion.div>
            </AnimatePresence>

            {/* Scene 04 Portal Activation Button (or Fallback Button) */}
            {(scene === 4 || showFallback) && !portalActivated && (
              <motion.div
                className="portal-activate-cta"
                initial={{ opacity: 0, scale: 0.92, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.55 }}
              >
                <MagneticButton
                  className="royal-open-palace-btn"
                  onClick={handleActivatePortal}
                >
                  <Sparkles size={16} />
                  <span>{t.opening.button}</span>
                  <Sparkles size={16} />
                </MagneticButton>
              </motion.div>
            )}

            {/* Bottom Scroll Prompt */}
            {scene < 4 && !showFallback && (
              <div className="heavenly-scroll-indicator light-ivory-pill">
                <span>{t.opening.scrollPrompt}</span>
                <span className="scroll-float-arrow">
                  <ArrowDown size={14} />
                </span>
              </div>
            )}
          </div>
        )}

        {/* Scene 05: Royal 3D Invitation Revealed Inside the Baby Sanctuary */}
        {insidePortal && (
          <InvitationReveal
            lang={lang}
            t={t}
            onEnterFullSite={onEnterFullSite}
            onReplayJourney={handleReplay}
          />
        )}
      </div>
    </section>
  );
}
