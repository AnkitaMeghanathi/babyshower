import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  CalendarDays,
  Clock3,
  MapPin,
  Share2,
  Copy,
  Check
} from "lucide-react";
import { LotusSVG } from "./DivineArt";
import { eventConfig } from "../config/eventConfig";
import { audioEngine } from "../utils/audioEngine";
import { buildWhatsAppShareUrl } from "../utils/calendarUtils";
import MagneticButton from "./MagneticButton";

function ButterflySVG({ className = "" }) {
  return (
    <svg
      className={`butterfly-svg ${className}`}
      width="26"
      height="22"
      viewBox="0 0 36 30"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18 14 C10 2 2 5 4 14 C5 19 12 19 18 16Z"
        fill="#F6D6DE"
        stroke="#D4AF37"
        strokeWidth="1"
      />
      <path
        d="M18 14 C26 2 34 5 32 14 C31 19 24 19 18 16Z"
        fill="#F6D6DE"
        stroke="#D4AF37"
        strokeWidth="1"
      />
      <path
        d="M18 16 C11 19 7 25 11 27 C15 28 17 22 18 18Z"
        fill="#FCE8DA"
        stroke="#D4AF37"
        strokeWidth="0.9"
      />
      <path
        d="M18 16 C25 19 29 25 25 27 C21 28 19 22 18 18Z"
        fill="#FCE8DA"
        stroke="#D4AF37"
        strokeWidth="0.9"
      />
      <line
        x1="18"
        y1="10"
        x2="18"
        y2="23"
        stroke="#9E741E"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function HeroSection({
  lang,
  t,
  revealActive = true,
  onTriggerEasterEgg
}) {
  const [activeCharm, setActiveCharm] = useState(null);
  const [copied, setCopied] = useState(false);
  const parentsName = eventConfig.parents.coupleDisplay[lang];

  const handleCharmTap = (charm) => {
    setActiveCharm(charm);
    audioEngine.playCharmSound(charm.id);
    window.setTimeout(() => {
      setActiveCharm((curr) => (curr?.id === charm.id ? null : curr));
    }, 2600);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      audioEngine.playCharmSound("flip");
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section className="fairytale-scene03-hero" id="hero-top">
      {/* Ambient Royal Silk Aurora & Floating Starlight Backdrop */}
      <div className="hero-palace-atmosphere" aria-hidden="true">
        <div className="hero-aurora-mesh" />
        <div className="hero-silk-drape hero-drape-left" />
        <div className="hero-silk-drape hero-drape-right" />
        <span className="corner-lotus cl-tl">
          <LotusSVG size={48} color="#F6D6DE" />
        </span>
        <span className="corner-lotus cl-tr">
          <LotusSVG size={48} color="#F6D6DE" />
        </span>
        <ButterflySVG className="hero-bfly-left" />
        <ButterflySVG className="hero-bfly-right" />
      </div>

      <motion.div
        className="hero-imperial-pavilion"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={
          revealActive
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 24, scale: 0.96 }
        }
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="video-hero-sanskrit">{eventConfig.sanskritBlessing}</p>

        <span className="scene-chapter-eyebrow">
          <Sparkles size={11} className="inline-kicker-star" />
          <span>
            {lang === "hi" ? "दृश्य ०३ · शाही निमंत्रण" : "SCENE 03 · THE ROYAL INVITATION"} · {t.hero.pill}
          </span>
        </span>

        <h1 className="hero-royal-headline hero-grand-display">{t.hero.title}</h1>

        <p className="hero-royal-submessage">{t.hero.subtitle}</p>

        {/* Editorial Royal Trio: Mother · Radha-Krishna Blessing · Father */}
        <div className="hero-editorial-trio">
          <motion.div
            className="trio-parent-medallion is-editorial"
            whileHover={{ y: -4 }}
          >
            <img
              src={eventConfig.images.momPortrait}
              alt={eventConfig.parents.mother.name[lang]}
              style={{ objectPosition: "center 18%" }}
            />
            <span>{eventConfig.parents.mother.name[lang]}</span>
          </motion.div>

          <div className="hero-womb-frame hero-rk-square trio-centerpiece is-grand-arch">
            <div className="hero-womb-aura" aria-hidden="true" />
            <img
              src={eventConfig.images.radhaKrishnaBaby}
              alt="Baby Radha and Baby Krishna sitting together on a floral swing"
              className="hero-womb-img"
            />
            <button
              type="button"
              className="hero-secret-star-btn"
              onClick={onTriggerEasterEgg}
              title={t.easterEgg.badge}
              aria-label="Open secret blessing"
            >
              ✦
            </button>
          </div>

          <motion.div
            className="trio-parent-medallion is-editorial"
            whileHover={{ y: -4 }}
          >
            <img
              src={eventConfig.images.dadPortrait}
              alt={eventConfig.parents.father.name[lang]}
              style={{ objectPosition: "center 18%" }}
            />
            <span>{eventConfig.parents.father.name[lang]}</span>
          </motion.div>
        </div>

        {/* Parents Calligraphy & Event Summary */}
        <div className="video-hero-names-block">
          <h2 className="video-couple-script">{parentsName}</h2>
          <p className="video-expecting-line">{eventConfig.parents.expectingLine[lang]}</p>
        </div>

        <div className="royal-invite-meta-strip">
          <span>
            <CalendarDays size={13} /> {eventConfig.event.date[lang]}
          </span>
          <span>
            <Clock3 size={13} /> {eventConfig.event.time[lang]}
          </span>
          <span>
            <MapPin size={13} /> {eventConfig.venue.name[lang]}
          </span>
        </div>

        {/* Interactive Matki / Mayur / Bansuri Divine Charms */}
        <div className="charm-pills-row" role="group" aria-label="Divine charms">
          {eventConfig.heroCharmPills.map((charm) => (
            <motion.button
              key={charm.id}
              type="button"
              className={`charm-pill ${activeCharm?.id === charm.id ? "active" : ""}`}
              onClick={() => handleCharmTap(charm)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.94 }}
            >
              <span aria-hidden="true">{charm.emoji}</span>
              <span>{charm.label[lang]}</span>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {activeCharm && (
            <motion.div
              key={activeCharm.id}
              className="charm-toast"
              initial={{ opacity: 0, y: 6, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4 }}
            >
              <Sparkles size={13} />
              <span>{activeCharm.toast[lang]}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Primary Action Strip: Explore, Share on WhatsApp, Copy Invite Link */}
        <div className="hero-action-cluster">
          <MagneticButton
            className="royal-open-palace-btn"
            onClick={() => {
              document.getElementById("parents")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span>{t.hero.scrollCue}</span>
          </MagneticButton>

          <div className="hero-secondary-actions">
            <a
              className="hero-glass-action"
              href={buildWhatsAppShareUrl(lang)}
              target="_blank"
              rel="noreferrer"
            >
              <Share2 size={14} />
              <span>{t.hero.shareWhatsApp}</span>
            </a>

            <button
              type="button"
              className="hero-glass-action"
              onClick={handleCopyLink}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? t.hero.linkCopied : t.hero.copyLink}</span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
