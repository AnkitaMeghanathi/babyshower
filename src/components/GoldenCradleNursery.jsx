import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Eye, RotateCcw, MoonStar } from "lucide-react";
import { eventConfig } from "../config/eventConfig";
import { audioEngine } from "../utils/audioEngine";
import MagneticButton from "./MagneticButton";

/**
 * Scene 06 — THE GOLDEN CRADLE REVEAL
 * Luxurious royal palace nursery with crystal chandeliers, floral silk garlands,
 * velvet drapes, sculpted champagne-gold cradle canopy, and realistic sleeping baby artwork.
 */
export default function GoldenCradleNursery({ lang, t }) {
  const stageRef = useRef(null);
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [viewMode, setViewMode] = useState("magical"); // "magical" (babyyyy.webp) | "serene" (baby.webp)
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const copy = t?.scene06 || {
    kicker: "SCENE 06 · THE GOLDEN CRADLE REVEAL",
    title: "The Royal Nursery Sanctuary",
    subtitle:
      "Beneath sparkling crystal chandeliers and garlands of pastel rose blossoms, step gently into our little one's golden cradle chamber.",
    unveilBtn: "Part the Velvet Drapes ✨",
    replayBtn: "Close Drapes ↺",
    nurseryPoem:
      "A royal cradle woven in stardust, soft silk lullabies, and endless prayers for our peacefully sleeping angel."
  };

  const activeBabyImage =
    viewMode === "magical"
      ? eventConfig.images.magicalWomb
      : eventConfig.images.heroWomb;

  const handleUnveil = () => {
    setCurtainsOpen(true);
    audioEngine.playCelebrationSparkle();
  };

  const handleCloseDrapes = () => {
    setCurtainsOpen(false);
    audioEngine.playCharmSound("flip");
  };

  const handlePointerMove = (e) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx, y: ny });
  };

  return (
    <section
      id="golden-cradle"
      className="golden-cradle-scene06"
      aria-labelledby="scene06-heading"
    >
      {/* Seamless Palace Sanctuary Atmospheric Backdrop */}
      <div className="cradle-sanctuary-atmosphere" aria-hidden="true">
        <div className="cradle-sunbeam-arch" />
        <div className="cradle-floating-sparkle s-1" />
        <div className="cradle-floating-sparkle s-2" />
        <div className="cradle-floating-sparkle s-3" />
      </div>

      <div className="cradle-scene06-inner">
        <motion.header
          className="cradle-scene06-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
        >
          <span className="scene-chapter-eyebrow">
            <Sparkles size={11} className="inline-kicker-star" />
            <span>{copy.kicker}</span>
          </span>

          <h2 id="scene06-heading" className="cradle-editorial-title">
            {copy.title}
          </h2>

          <p className="cradle-editorial-subtitle">{copy.subtitle}</p>
        </motion.header>

        {/* Full-Width Immersive Palace Nursery Chamber */}
        <div
          ref={stageRef}
          className="palace-nursery-chamber"
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        >
          {/* Ornamental Architectural Palace Filigree Arch (Zero primitive cylinders) */}
          <svg
            className="palace-arch-tracery"
            viewBox="0 0 1200 720"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="palaceGoldTracery" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F5DD97" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#E6A998" stopOpacity="0.85" />
              </linearGradient>
            </defs>
            <path
              d="M 80 720 L 80 280 Q 80 56 600 44 Q 1120 56 1120 280 L 1120 720"
              fill="none"
              stroke="url(#palaceGoldTracery)"
              strokeWidth="3"
            />
            <path
              d="M 110 720 L 110 292 Q 110 86 600 74 Q 1090 86 1090 292 L 1090 720"
              fill="none"
              stroke="rgba(212, 175, 55, 0.42)"
              strokeWidth="1.4"
              strokeDasharray="8 8"
            />
          </svg>

          {/* Overhead Crystal Chandelier Silhouette */}
          <div
            className="nursery-crystal-chandelier"
            style={{
              transform: `translate3d(${tilt.x * -10}px, ${tilt.y * -6}px, 0)`
            }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 360 150" className="chandelier-filigree-svg">
              <defs>
                <radialGradient id="chandelierGlow" cx="50%" cy="45%" r="52%">
                  <stop offset="0%" stopColor="#FFF7DA" stopOpacity="0.95" />
                  <stop offset="55%" stopColor="#F7D57E" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#F7D57E" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="180" cy="76" r="76" fill="url(#chandelierGlow)" />
              <line x1="180" y1="0" x2="180" y2="34" stroke="#C89F2F" strokeWidth="3" />
              <path
                d="M 90 54 Q 135 88 180 42 Q 225 88 270 54"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="2.5"
              />
              <path
                d="M 118 82 Q 150 112 180 76 Q 210 112 242 82"
                fill="none"
                stroke="#E5C158"
                strokeWidth="2"
              />
              {[90, 125, 152, 180, 208, 235, 270].map((cx, i) => (
                <polygon
                  key={cx}
                  points={`${cx},${i === 3 ? 86 : 62} ${cx - 5},${i === 3 ? 104 : 80} ${cx},${i === 3 ? 120 : 94} ${cx + 5},${i === 3 ? 104 : 80}`}
                  fill="#FFFDF5"
                  stroke="#E8C66B"
                  strokeWidth="1"
                  className="crystal-drop"
                />
              ))}
            </svg>
          </div>

          {/* Floral Garland Drapery Along Upper Canopy */}
          <div className="nursery-floral-garland-left" aria-hidden="true" />
          <div className="nursery-floral-garland-right" aria-hidden="true" />

          {/* Sculpted Golden Cradle Canopy + Realistic Sleeping Baby Artwork */}
          <div
            className="golden-cradle-sanctuary-core"
            style={{
              transform: `translate3d(${tilt.x * 12}px, ${tilt.y * 8}px, 0)`
            }}
          >
            <div className="cradle-auric-halo" aria-hidden="true" />

            {/* Suspended Golden Swing Chains & Crescent Frame */}
            <div className="cradle-crescent-swing">
              <div className="cradle-chains" aria-hidden="true">
                <span />
                <span />
              </div>

              <div className="cradle-medallion-frame">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeBabyImage}
                    src={activeBabyImage}
                    alt={
                      lang === "hi"
                        ? "सुनहरे पालने में शांति से सोया हुआ नन्हा शिशु"
                        : "Peacefully sleeping baby resting in radiant golden candlelight"
                    }
                    className="cradle-baby-artwork"
                    initial={{ opacity: 0.25, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.65 }}
                    loading="lazy"
                  />
                </AnimatePresence>
                <div className="cradle-silk-vignette" aria-hidden="true" />
              </div>

              {/* Sculpted Champagne-Gold Crescent Cradle Base Trim */}
              <svg
                className="cradle-gold-crescent-base"
                viewBox="0 0 420 84"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="cradleBarGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#B88920" />
                    <stop offset="50%" stopColor="#F8E29B" />
                    <stop offset="100%" stopColor="#B88920" />
                  </linearGradient>
                </defs>
                <path
                  d="M 28 16 Q 210 86 392 16"
                  fill="none"
                  stroke="url(#cradleBarGrad)"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d="M 64 26 Q 210 74 356 26"
                  fill="none"
                  stroke="rgba(246, 214, 222, 0.85)"
                  strokeWidth="3"
                  strokeDasharray="5 7"
                />
              </svg>
            </div>
          </div>

          {/* Interactive Royal Blush & Champagne Velvet Drapes */}
          <motion.div
            className="palace-velvet-drape drape-left"
            animate={curtainsOpen ? { x: "-104%" } : { x: "0%" }}
            transition={{ duration: 1.15, ease: [0.65, 0, 0.35, 1] }}
            aria-hidden="true"
          />
          <motion.div
            className="palace-velvet-drape drape-right"
            animate={curtainsOpen ? { x: "104%" } : { x: "0%" }}
            transition={{ duration: 1.15, ease: [0.65, 0, 0.35, 1] }}
            aria-hidden="true"
          />

          {/* Unveil Action Center Overlay */}
          {!curtainsOpen && (
            <div className="cradle-drape-overlay-cta">
              <MagneticButton className="royal-open-palace-btn" onClick={handleUnveil}>
                <Eye size={16} />
                <span>{copy.unveilBtn}</span>
              </MagneticButton>
            </div>
          )}
        </div>

        {/* Sanctuary Controls & Dreamy Glimpse Switcher */}
        <div className="cradle-sanctuary-controls">
          <div className="cradle-view-pills" role="group" aria-label="Baby visual modes">
            <button
              type="button"
              className={`cradle-mode-pill ${viewMode === "magical" ? "active" : ""}`}
              onClick={() => {
                setViewMode("magical");
                if (!curtainsOpen) handleUnveil();
              }}
            >
              <Sparkles size={13} />
              <span>{lang === "hi" ? "पुष्प-आलोक दर्शन" : "Floral Halo View"}</span>
            </button>
            <button
              type="button"
              className={`cradle-mode-pill ${viewMode === "serene" ? "active" : ""}`}
              onClick={() => {
                setViewMode("serene");
                if (!curtainsOpen) handleUnveil();
              }}
            >
              <MoonStar size={13} />
              <span>{lang === "hi" ? "स्वर्णिम स्वप्न दर्शन" : "Golden Slumber View"}</span>
            </button>
            {curtainsOpen && (
              <button
                type="button"
                className="cradle-mode-pill"
                onClick={handleCloseDrapes}
              >
                <RotateCcw size={13} />
                <span>{copy.replayBtn}</span>
              </button>
            )}
          </div>

          <p className="cradle-closing-poem">“{copy.nurseryPoem}”</p>
        </div>
      </div>
    </section>
  );
}
