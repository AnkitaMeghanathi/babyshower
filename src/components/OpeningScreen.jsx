import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Music2 } from "lucide-react";
import { eventConfig } from "../config/eventConfig";
import LanguageSwitcher from "./LanguageSwitcher";
import MusicPlayer from "./MusicPlayer";
import MagneticButton from "./MagneticButton";

export default function OpeningScreen({
  lang,
  setLang,
  t,
  isMusicPlaying,
  onToggleMusic,
  onOpenStart,
  onRevealStart,
  onOpenComplete,
  onSkipIntro
}) {
  const [entering, setEntering] = useState(false);
  const [pointerTilt, setPointerTilt] = useState({ x: 0, y: 0 });
  const startedRef = useRef(false);

  const sparkles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, idx) => ({
        id: idx,
        left: `${5 + ((idx * 4.3) % 90)}%`,
        delay: `${(idx * 0.45) % 6}s`,
        duration: `${6 + (idx % 5) * 1.6}s`,
        isPetal: idx % 3 === 0
      })),
    []
  );

  const handlePointerMove = (e) => {
    if (entering || window.matchMedia("(pointer: coarse)").matches) return;
    const x = (e.clientX / window.innerWidth - 0.5) * -14;
    const y = (e.clientY / window.innerHeight - 0.5) * -10;
    setPointerTilt({ x, y });
  };

  const handleEnableSoundEarly = () => {
    if (!isMusicPlaying) {
      onToggleMusic?.();
    }
  };

  const handleEnterPortal = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    setEntering(true);
    onOpenStart?.();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      onRevealStart?.();
      onOpenComplete?.();
      return;
    }

    // Trigger invitation reveal mid-zoom, then fade out cleanly
    window.setTimeout(() => {
      onRevealStart?.();
    }, 1050);

    window.setTimeout(() => {
      onOpenComplete?.();
    }, 1900);
  };

  return (
    <motion.section
      className="portal-entrance-screen"
      onPointerMove={handlePointerMove}
      aria-label={t.opening.topBlessing}
      animate={entering ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.75, delay: entering ? 1.15 : 0, ease: "easeInOut" }}
    >
      {/* Full-Screen User Entrance Image with Smooth Zoom-In Into the Portal */}
      <motion.div
        className="portal-bg-stage"
        animate={
          entering
            ? { scale: 1.48, y: "4%" }
            : {
                scale: 1.04,
                x: pointerTilt.x,
                y: pointerTilt.y
              }
        }
        transition={
          entering
            ? { duration: 1.75, ease: [0.45, 0, 0.25, 1] }
            : { type: "spring", stiffness: 60, damping: 20 }
        }
      >
        <img
          src={eventConfig.images.royalPortalEntrance}
          alt="Celestial golden portal archway and glowing marble staircase among clouds"
          className="portal-entrance-img"
        />
        <div className="portal-vignette" aria-hidden="true" />
      </motion.div>

      {/* Glowing Light Bloom From Center of the Portal Arch */}
      <motion.div
        className="portal-center-radiance"
        animate={entering ? { opacity: 1, scale: 1.9 } : { opacity: 0.25, scale: 1 }}
        transition={{ duration: 1.35, ease: "easeOut" }}
        aria-hidden="true"
      />

      {/* Floating Golden Sparkles & Petals */}
      <div className="palace-ambient-particles" aria-hidden="true">
        {sparkles.map((s) => (
          <span
            key={s.id}
            className={`palace-particle ${s.isPetal ? "is-petal" : "is-gold"}`}
            style={{
              left: s.left,
              animationDelay: s.delay,
              animationDuration: s.duration
            }}
          />
        ))}
      </div>

      {/* Top HUD: Piano Ambience, Language & Skip » */}
      <div className="opening-top-bar dream-top-bar">
        {!isMusicPlaying ? (
          <button
            type="button"
            className="piano-ambience-pill"
            onClick={handleEnableSoundEarly}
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
            disabled={entering}
          >
            <span>{t.opening.skipIntro}</span>
          </button>
        </div>
      </div>

      {/* Centered Invitation Gate Card */}
      <motion.div
        className="portal-entrance-overlay-card"
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={
          entering
            ? { opacity: 0, scale: 0.9, y: 12 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: entering ? 0.55 : 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="portal-kicker">{t.opening.topBlessing}</span>
        <p className="portal-sub">{t.opening.subtitle}</p>
        <h1 className="portal-headline">{t.opening.headline}</h1>
        <p className="portal-hint">{t.opening.hint}</p>

        <MagneticButton
          className="royal-open-palace-btn unlock-magic-btn"
          onClick={handleEnterPortal}
          disabled={entering}
        >
          <Sparkles size={16} />
          <span>{entering ? t.opening.openingNow : t.opening.button}</span>
          <Sparkles size={16} />
        </MagneticButton>
      </motion.div>
    </motion.section>
  );
}
