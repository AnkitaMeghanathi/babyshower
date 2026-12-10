import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import { Sparkles, Music2 } from "lucide-react";
import { eventConfig } from "../config/eventConfig";
import EnchantedPalaceEntrance from "./EnchantedPalaceEntrance";
import LanguageSwitcher from "./LanguageSwitcher";
import MusicPlayer from "./MusicPlayer";
import MagneticButton from "./MagneticButton";

function CourtyardButterfly({ className = "" }) {
  return (
    <svg className={`courtyard-butterfly ${className}`} width="30" height="26" viewBox="0 0 36 30" fill="none" aria-hidden="true">
      <path d="M18 14 C10 2 2 5 4 14 C5 19 12 19 18 16Z" fill="#F8DCE4" stroke="#D4AF37" strokeWidth="1" />
      <path d="M18 14 C26 2 34 5 32 14 C31 19 24 19 18 16Z" fill="#F8DCE4" stroke="#D4AF37" strokeWidth="1" />
      <path d="M18 16 C11 19 7 25 11 27 C15 28 17 22 18 18Z" fill="#FFF3C4" stroke="#D4AF37" strokeWidth="0.9" />
      <path d="M18 16 C25 19 29 25 25 27 C21 28 19 22 18 18Z" fill="#FFF3C4" stroke="#D4AF37" strokeWidth="0.9" />
      <line x1="18" y1="10" x2="18" y2="23" stroke="#9E741E" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function RoyalKingdomGate({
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
  const [phase, setPhase] = useState("idle"); // "idle" | "parting" | "revealed"
  const rootRef = useRef(null);
  const archRef = useRef(null);
  const leftCurtainRef = useRef(null);
  const rightCurtainRef = useRef(null);
  const courtyardGlowRef = useRef(null);
  const cradleRevealedRef = useRef(null);
  const plaqueRef = useRef(null);
  const ctaWrapRef = useRef(null);
  const startedRef = useRef(false);
  const timelineRef = useRef(null);

  const kingdomParticles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${4 + ((i * 4.1) % 92)}%`,
        delay: `${(i * 0.38) % 6}s`,
        duration: `${6.5 + (i % 5) * 1.6}s`,
        isStar: i % 3 === 0
      })),
    []
  );

  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
    };
  }, []);

  const handlePointerParallax = (e) => {
    if (phase !== "idle" || window.matchMedia("(pointer: coarse)").matches) return;
    if (!archRef.current) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 10;
    const y = (e.clientY / window.innerHeight - 0.5) * 6;
    gsap.to(archRef.current, {
      rotateY: x * 0.35,
      rotateX: -y * 0.35,
      duration: 0.5,
      ease: "power2.out"
    });
  };

  const handleOpenInvitation = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    setPhase("parting");
    onOpenStart?.();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      onRevealStart?.();
      onOpenComplete?.();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onOpenComplete?.();
      }
    });
    timelineRef.current = tl;

    // Step 1: Entrance CTA glows & dissolves
    tl.to(ctaWrapRef.current, {
      scale: 1.05,
      opacity: 0,
      duration: 0.45,
      ease: "power2.out"
    })
      // Step 2: Golden courtyard glow floods from inside
      .to(
        courtyardGlowRef.current,
        {
          opacity: 1,
          scale: 1.25,
          duration: 0.9,
          ease: "power2.out"
        },
        0.15
      )
      // Step 3: Blush-pink velvet curtains flowing from ceiling sweep & gather outward
      .to(
        leftCurtainRef.current,
        {
          xPercent: -92,
          scaleX: 0.38,
          skewY: -1.8,
          duration: 1.45,
          ease: "power3.inOut"
        },
        0.3
      )
      .to(
        rightCurtainRef.current,
        {
          xPercent: 92,
          scaleX: 0.38,
          skewY: 1.8,
          duration: 1.45,
          ease: "power3.inOut"
        },
        0.35
      )
      // Step 4: Sleeping baby on floating cloud + ivory-and-gold plaque emerge with magical glow
      .fromTo(
        cradleRevealedRef.current,
        { opacity: 0, scale: 0.88, y: 22 },
        { opacity: 1, scale: 1, y: 0, duration: 1.0, ease: "power3.out" },
        0.95
      )
      .fromTo(
        plaqueRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.85, ease: "power2.out" },
        1.2
      )
      .call(
        () => {
          setPhase("revealed");
          onRevealStart?.();
        },
        null,
        2.15
      )
      // Hold briefly on the sleeping baby & plaque inside the palace, then enter smoothly
      .to(
        rootRef.current,
        {
          opacity: 0,
          duration: 0.85,
          ease: "power2.inOut"
        },
        3.25
      );
  };

  return (
    <motion.section
      ref={rootRef}
      className="palace-opening-overlay enchanted-kingdom-overlay"
      onPointerMove={handlePointerParallax}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.85, ease: "easeOut" }}
      aria-label="Enchanted Royal Palace Entrance"
    >
      {/* Top Controls: Piano Ambience, Language & Skip » */}
      <div className="opening-top-bar dream-top-bar">
        {!isMusicPlaying ? (
          <button
            type="button"
            className="piano-ambience-pill"
            onClick={() => onToggleMusic?.()}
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
          <LanguageSwitcher lang={lang} onChange={setLang} variant="light" />
          <button
            type="button"
            className="skip-intro-btn pastel-skip"
            onClick={onSkipIntro}
            disabled={phase !== "idle"}
          >
            <span>{t.opening.skipIntro}</span>
          </button>
        </div>
      </div>

      {/* Floating Butterflies, Glowing Stars & Golden Particles */}
      <div className="palace-ambient-particles" aria-hidden="true">
        {kingdomParticles.map((p) => (
          <span
            key={p.id}
            className={`palace-particle ${p.isStar ? "is-star" : "is-gold"}`}
            style={{
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration
            }}
          />
        ))}
        <CourtyardButterfly className="cb-1" />
        <CourtyardButterfly className="cb-2" />
        <CourtyardButterfly className="cb-3" />
      </div>

      {/* Monumental Golden Palace Arch, Crown, Chandeliers, Roses, Ceiling Velvet Curtains & Cloud Baby */}
      <EnchantedPalaceEntrance
        archRef={archRef}
        leftCurtainRef={leftCurtainRef}
        rightCurtainRef={rightCurtainRef}
        courtyardGlowRef={courtyardGlowRef}
        cradleRevealedRef={cradleRevealedRef}
        plaqueRef={plaqueRef}
        lang={lang}
        t={t}
        coupleName={eventConfig.parents.coupleDisplay[lang]}
        eventDate={eventConfig.event.date[lang]}
        eventTime={eventConfig.event.time[lang]}
      />

      {/* Centered Ivory-and-Gold Entrance Plaque CTA */}
      <motion.div
        ref={ctaWrapRef}
        className="palace-center-cta enchanted-plaque-cta"
        initial={{ opacity: 0, y: 20, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.2 }}
      >
        <span className="palace-blessing-top">{t.opening.kingdomKicker}</span>
        <h1 className="palace-entrance-title kingdom-headline">
          {t.opening.kingdomHeadline}
        </h1>
        <p className="palace-entrance-hint">{t.opening.kingdomHint}</p>

        <MagneticButton
          className="royal-open-palace-btn"
          onClick={handleOpenInvitation}
          disabled={phase !== "idle"}
        >
          <Sparkles size={16} />
          <span>{phase === "idle" ? t.opening.button : t.opening.openingNow}</span>
          <Sparkles size={16} />
        </MagneticButton>
      </motion.div>
    </motion.section>
  );
}
