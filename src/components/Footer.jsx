import React, { useState } from "react";
import { motion } from "framer-motion";
import { Share2, BookmarkCheck, Check, Sparkles, RotateCcw } from "lucide-react";
import { eventConfig } from "../config/eventConfig";
import { buildWhatsAppShareUrl, downloadCalendarICS } from "../utils/calendarUtils";
import { audioEngine } from "../utils/audioEngine";
import MagneticButton from "./MagneticButton";

export default function Footer({ lang, t, onTriggerEasterEgg, onReplayJourney }) {
  const [savedCal, setSavedCal] = useState(false);
  const [confettiCount, setConfettiCount] = useState(0);

  const handleSaveDate = () => {
    downloadCalendarICS(lang);
    setSavedCal(true);
    window.setTimeout(() => setSavedCal(false), 3000);
  };

  const handleConfetti = () => {
    setConfettiCount((c) => c + 1);
    audioEngine.playCelebrationSparkle();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="video-closing-footer finale-sunset-horizon">
      <div className="finale-sunset-stars" aria-hidden="true" />
      <div className="finale-sunset-clouds" aria-hidden="true" />
      <div className="container">
        <motion.div
          className="finale-celebration-shell finale-open-sanctuary"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          {/* Floating Pastel Balloons */}
          <div className="finale-balloons-layer" aria-hidden="true">
            <span className="finale-balloon fb-left" />
            <span className="finale-balloon fb-right" />
          </div>

          {confettiCount > 0 && (
            <div key={confettiCount} className="rsvp-confetti-layer" aria-hidden="true">
              {Array.from({ length: 28 }).map((_, idx) => (
                <span
                  key={idx}
                  className="confetti-piece"
                  style={{
                    left: `${4 + ((idx * 3.4) % 92)}%`,
                    animationDelay: `${(idx % 5) * 0.08}s`,
                    color: ["#D4AF37", "#E899B0", "#F6DF96", "#A8D5F2", "#FCE8DA"][idx % 5]
                  }}
                >
                  {idx % 3 === 0 ? "♥" : "✦"}
                </span>
              ))}
            </div>
          )}

          <span className="scene-chapter-eyebrow finale-scene08-tag">
            <Sparkles size={11} className="inline-kicker-star" />
            <span>{lang === "hi" ? "दृश्य ०८ · पावन समापन एवं आशीर्वाद" : "SCENE 08 · THE FINAL BLESSING"}</span>
          </span>

          {/* Final Celebration Radha-Krishna Baby Image */}
          <div className="finale-baby-portrait-wrap finale-rk-square">
            <img
              src={eventConfig.images.radhaKrishnaBaby}
              alt="Baby Radha and Baby Krishna blessing on a floral jhula"
              className="finale-baby-img"
              loading="lazy"
            />
          </div>

          <p className="video-card-sanskrit">{t.footer.mantra}</p>

          <h2 className="closing-serif-headline finale-glow-title">{t.footer.headline}</h2>

          <p className="closing-couple-script">{eventConfig.parents.coupleDisplay[lang]}</p>
          <p className="closing-expecting-sub">{t.footer.closing}</p>

          <div className="closing-action-pills">
            <MagneticButton className="save-date-gold-pill" onClick={handleConfetti}>
              <Sparkles size={14} />
              <span>{t.footer.confettiBtn}</span>
            </MagneticButton>

            <a
              className="btn-royal-peacock-pill"
              href={buildWhatsAppShareUrl(lang)}
              target="_blank"
              rel="noreferrer"
            >
              <Share2 size={14} />
              <span>{t.footer.shareBtn}</span>
            </a>

            <button
              type="button"
              className="btn-ivory-outline-pill"
              onClick={handleSaveDate}
            >
              {savedCal ? <Check size={14} /> : <BookmarkCheck size={14} />}
              <span>{t.footer.saveDateBtn}</span>
            </button>
          </div>

          <div className="closing-footer-links">
            <button type="button" className="closing-top-pill" onClick={scrollToTop}>
              {t.footer.backTop}
            </button>

            {onReplayJourney && (
              <button
                type="button"
                className="closing-top-pill closing-replay-pill"
                onClick={onReplayJourney}
              >
                <RotateCcw size={13} />
                <span>{t.opening.replayBtn}</span>
              </button>
            )}
          </div>

          <button
            type="button"
            className="closing-easter-link"
            onClick={onTriggerEasterEgg}
          >
            {t.footer.easterEggHint}
          </button>
        </motion.div>
      </div>
    </footer>
  );
}
