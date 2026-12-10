import React from "react";
import { motion } from "framer-motion";
import { PeacockFeatherSVG } from "./DivineArt";

/**
 * Full-screen Royal Peacock-Blue Damask Envelope with Centered Golden Peacock-Feather Wax Seal
 * Matches the luxury opening sequence in the reference video.
 */
export default function EnvelopeAnimation({ phase, onTriggerOpen, t }) {
  const isBreaking = phase === "breaking" || phase === "opening" || phase === "curtains";
  const isOpening = phase === "opening" || phase === "curtains";

  return (
    <div
      className={`damask-envelope-fullscreen ${isOpening ? "is-opening" : ""}`}
      onClick={phase === "idle" ? onTriggerOpen : undefined}
      role={phase === "idle" ? "button" : undefined}
      tabIndex={phase === "idle" ? 0 : undefined}
      onKeyDown={(e) => {
        if (phase === "idle" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onTriggerOpen();
        }
      }}
      aria-label={t.button}
    >
      {/* Glowing Celestial Dawn Backdrop Revealed Inside the Envelope */}
      <div className="envelope-dawn-sky" aria-hidden="true">
        <div className="dawn-sunbeams" />
        <div className="dawn-lotus-floaters">
          <span className="lotus-float lf-1">🪷</span>
          <span className="lotus-float lf-2">🦋</span>
          <span className="lotus-float lf-3">🌸</span>
          <span className="lotus-float lf-4">✨</span>
        </div>
      </div>

      {/* Ornate Gold Botanical Damask SVG Overlay Pattern */}
      <svg className="damask-pattern-svg" aria-hidden="true">
        <defs>
          <pattern id="royalDamask" width="160" height="160" patternUnits="userSpaceOnUse">
            <g stroke="rgba(229, 193, 108, 0.42)" strokeWidth="1.2" fill="none">
              <path d="M80 12 C94 34 94 58 80 76 C66 58 66 34 80 12Z" />
              <path d="M80 148 C94 126 94 102 80 84 C66 102 66 126 80 148Z" />
              <path d="M12 80 C34 66 58 66 76 80 C58 94 34 94 12 80Z" />
              <path d="M148 80 C126 66 102 66 84 80 C102 94 126 94 148 80Z" />
              <path d="M24 24 Q55 38 64 64 Q38 55 24 24Z" />
              <path d="M136 24 Q105 38 96 64 Q122 55 136 24Z" />
              <path d="M24 136 Q55 122 64 96 Q38 105 24 136Z" />
              <path d="M136 136 Q105 122 96 96 Q122 105 136 136Z" />
              <circle cx="80" cy="80" r="6" fill="rgba(229, 193, 108, 0.25)" />
              <circle cx="20" cy="80" r="2.5" fill="rgba(229, 193, 108, 0.35)" />
              <circle cx="140" cy="80" r="2.5" fill="rgba(229, 193, 108, 0.35)" />
              <circle cx="80" cy="20" r="2.5" fill="rgba(229, 193, 108, 0.35)" />
              <circle cx="80" cy="140" r="2.5" fill="rgba(229, 193, 108, 0.35)" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#royalDamask)" />
      </svg>

      {/* Four Envelope Flaps Meeting at Center */}
      <motion.div
        className="env-flap-top"
        animate={isOpening ? { y: "-62%", opacity: 0 } : { y: "0%", opacity: 1 }}
        transition={{ duration: 0.95, ease: [0.33, 1, 0.68, 1] }}
      />
      <motion.div
        className="env-flap-left"
        animate={isOpening ? { x: "-48%", opacity: 0.25 } : { x: "0%", opacity: 1 }}
        transition={{ duration: 0.95, ease: [0.33, 1, 0.68, 1] }}
      />
      <motion.div
        className="env-flap-right"
        animate={isOpening ? { x: "48%", opacity: 0.25 } : { x: "0%", opacity: 1 }}
        transition={{ duration: 0.95, ease: [0.33, 1, 0.68, 1] }}
      />
      <motion.div
        className="env-flap-bottom"
        animate={isOpening ? { y: "36%", opacity: 0.35 } : { y: "0%", opacity: 1 }}
        transition={{ duration: 0.95, ease: [0.33, 1, 0.68, 1] }}
      />

      {/* Centered Golden Wax Seal Embossed with Peacock Feather */}
      <div className="wax-seal-center-wrap">
        {isBreaking && (
          <div className="seal-aura-burst" aria-hidden="true">
            <span className="seal-glow-ring" />
            {Array.from({ length: 18 }).map((_, idx) => (
              <span
                key={idx}
                className="seal-spark"
                style={{ "--angle": `${idx * 20}deg` }}
              />
            ))}
          </div>
        )}

        <motion.button
          type="button"
          className={`peacock-wax-seal ${isBreaking ? "is-breaking" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onTriggerOpen();
          }}
          disabled={phase !== "idle"}
          aria-label={t.button}
          whileHover={phase === "idle" ? { scale: 1.07 } : {}}
          whileTap={phase === "idle" ? { scale: 0.94 } : {}}
        >
          <motion.span
            className="wax-half wax-left"
            animate={
              isBreaking
                ? { x: -44, y: 14, rotate: -26, opacity: 0 }
                : { x: 0, y: 0, rotate: 0, opacity: 1 }
            }
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          <motion.span
            className="wax-half wax-right"
            animate={
              isBreaking
                ? { x: 44, y: 14, rotate: 26, opacity: 0 }
                : { x: 0, y: 0, rotate: 0, opacity: 1 }
            }
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          <span className="wax-emboss-inner">
            <PeacockFeatherSVG width={46} height={70} />
          </span>
        </motion.button>

        {phase === "idle" && (
          <motion.div
            className="seal-tap-caption"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <span>{t.topBlessing}</span>
            <strong>{t.button}</strong>
          </motion.div>
        )}
      </div>
    </div>
  );
}
