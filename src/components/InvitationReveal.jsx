import React from "react";
import { motion } from "framer-motion";
import { CalendarDays, Clock3, MapPin, Sparkles, RotateCcw, ArrowDown } from "lucide-react";
import { eventConfig } from "../config/eventConfig";
import { LotusSVG } from "./DivineArt";
import MagneticButton from "./MagneticButton";

/**
 * InvitationReveal
 * Appears harmoniously inside the 3D Baby Cloud Sanctuary once the visitor
 * passes through the Golden Celestial Portal.
 */
export default function InvitationReveal({
  lang,
  t,
  onEnterFullSite,
  onReplayJourney
}) {
  return (
    <motion.div
      className="celestial-invitation-reveal"
      initial={{ opacity: 0, scale: 0.9, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="celestial-reveal-arch">
        <div className="reveal-arch-filigree" aria-hidden="true" />

        <LotusSVG size={38} color="#F6D6DE" />

        <span className="reveal-kingdom-tag">
          <Sparkles size={11} /> {t.opening.topBlessing} · {t.opening.subtitle}
        </span>

        <h1 className="reveal-royal-title">{t.hero.title}</h1>

        <p className="reveal-special-message">{t.hero.subtitle}</p>

        <div className="reveal-parents-line">
          <small>{lang === "hi" ? "स्नेही निवेदक" : "With Joy & Love From"}</small>
          <strong>{eventConfig.parents.coupleDisplay[lang]}</strong>
        </div>

        <div className="reveal-details-row">
          <span>
            <CalendarDays size={14} /> {eventConfig.event.date[lang]}
          </span>
          <span>
            <Clock3 size={14} /> {eventConfig.event.time[lang]}
          </span>
          <span>
            <MapPin size={14} /> {eventConfig.venue.name[lang]}
          </span>
        </div>

        <div className="reveal-cta-group">
          <MagneticButton className="royal-open-palace-btn" onClick={onEnterFullSite}>
            <span>{t.hero.scrollCue}</span>
            <ArrowDown size={15} />
          </MagneticButton>

          <button
            type="button"
            className="replay-journey-btn"
            onClick={onReplayJourney}
          >
            <RotateCcw size={13} />
            <span>{t.opening.replayBtn}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
