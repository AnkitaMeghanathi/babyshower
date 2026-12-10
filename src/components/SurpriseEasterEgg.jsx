import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, RefreshCw } from "lucide-react";
import { eventConfig } from "../config/eventConfig";
import { LotusSVG, PeacockFeatherSVG } from "./DivineArt";
import { audioEngine } from "../utils/audioEngine";

export default function SurpriseEasterEgg({ open, onClose, lang, t }) {
  const [fortuneIdx, setFortuneIdx] = useState(0);
  const fortunes = eventConfig.easterEggFortunes[lang] || eventConfig.easterEggFortunes.en;

  const nextFortune = () => {
    setFortuneIdx((prev) => (prev + 1) % fortunes.length);
    audioEngine.playCelebrationSparkle();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="easter-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={t.easterEgg.title}
        >
          <motion.div
            className="easter-modal-card"
            initial={{ scale: 0.85, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 18, opacity: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="easter-close-btn"
              onClick={onClose}
              aria-label={t.easterEgg.close}
            >
              <X size={18} />
            </button>

            <div className="easter-badge">
              <Sparkles size={13} />
              <span>{t.easterEgg.badge}</span>
              <Sparkles size={13} />
            </div>

            <div className="easter-art-row">
              <PeacockFeatherSVG width={46} height={72} />
              <LotusSVG size={50} color="#F6D6DE" />
              <PeacockFeatherSVG width={46} height={72} />
            </div>

            <h3>{t.easterEgg.title}</h3>

            <motion.p
              key={fortuneIdx}
              className="easter-fortune-text"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              “{fortunes[fortuneIdx]}”
            </motion.p>

            <div className="easter-actions">
              <button type="button" className="btn-gold-primary" onClick={nextFortune}>
                <RefreshCw size={15} />
                <span>{t.easterEgg.buttonAnother}</span>
              </button>
              <button type="button" className="btn-outline-gold-dark" onClick={onClose}>
                <span>{t.easterEgg.close}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
