import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCw, Sparkles } from "lucide-react";
import { eventConfig } from "../config/eventConfig";
import { audioEngine } from "../utils/audioEngine";
import { LotusSVG } from "./DivineArt";

function FlipParentCard({ person, lang, t, variant }) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const name = person.name[lang];

  const handleToggle = () => {
    setFlipped((prev) => !prev);
    audioEngine.playCharmSound("flip");
  };

  const handleMove = (e) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 9, ry: x * 9 });
  };

  return (
    <div
      className="flip-card-perspective"
      onClick={handleToggle}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleToggle();
        }
      }}
      aria-pressed={flipped}
      aria-label={`${name} - ${flipped ? t.tapToFlipBack : t.tapToRead}`}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: "transform 0.18s ease-out"
      }}
    >
      <div className={`flip-card-inner ${flipped ? "is-flipped" : ""}`}>
        {/* Front Face */}
        <div className={`flip-face flip-front parent-theme-${variant}`}>
          <div className="parent-ornate-crest" aria-hidden="true">
            <LotusSVG size={24} color={variant === "mother" ? "#E8A4B8" : "#A8D5F2"} />
          </div>

          <div className="flip-portrait-ring square-character-ring royal-animated-ring">
            <img
              src={person.photo}
              alt={name}
              loading="lazy"
              style={{ objectPosition: "center 18%" }}
            />
          </div>

          <h3>{name}</h3>
          <span className="flip-role-label">{person.nickname[lang]}</span>
          <p className="flip-fun-fact">{person.funFact[lang]}</p>

          <span className="flip-hint-pill">
            <RotateCw size={11} /> {t.tapToRead}
          </span>
        </div>

        {/* Back Face */}
        <div className={`flip-face flip-back parent-theme-${variant}`}>
          <Sparkles size={18} color="#D4AF37" aria-hidden="true" />
          <h4>{person.noteTitle[lang]}</h4>
          <p className="flip-note-body">“{person.note[lang]}”</p>
          <span className="flip-hint-pill">
            <RotateCw size={11} /> {t.tapToFlipBack}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ParentsSection({ lang, t }) {
  return (
    <section className="fairytale-scene04-parents" id="parents">
      <div className="parents-romantic-backdrop" aria-hidden="true">
        <img
          src={eventConfig.images.coupleRoseGarden}
          alt=""
          className="parents-ambient-img ambient-left"
          loading="lazy"
        />
        <img
          src={eventConfig.images.momChaise}
          alt=""
          className="parents-ambient-img ambient-right"
          loading="lazy"
        />
      </div>

      <div className="container">
        <motion.div
          className="parents-editorial-sanctuary"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="scene-chapter-eyebrow">
            <Sparkles size={11} className="inline-kicker-star" />
            <span>
              {lang === "hi"
                ? `दृश्य ०४ · ${t.parents.kicker}`
                : `SCENE 04 · THE CELEBRATION OF LOVE`}
            </span>
          </span>
          <h2 className="video-script-heading parents-grand-heading">{t.parents.title}</h2>
          <div className="video-tiny-hearts" aria-hidden="true">🩷 ✦ 🩵</div>

          <div className="flip-parents-grid">
            <FlipParentCard
              person={eventConfig.parents.mother}
              lang={lang}
              t={t.parents}
              variant="mother"
            />
            <FlipParentCard
              person={eventConfig.parents.father}
              lang={lang}
              t={t.parents}
              variant="father"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
