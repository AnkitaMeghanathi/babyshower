import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Sparkles, RotateCcw } from "lucide-react";
import { audioEngine } from "../utils/audioEngine";
import MagneticButton from "./MagneticButton";

const BALLOONS = [
  {
    id: "b1",
    color: "#F6C8D6",
    wish: { en: "Endless Giggles! 🩷", hi: "अनगिनत हँसी-खुशी! 🩷" }
  },
  {
    id: "b2",
    color: "#F9E29C",
    wish: { en: "Golden Blessings ✨", hi: "सुनहरा आशीर्वाद ✨" }
  },
  {
    id: "b3",
    color: "#C9E2F8",
    wish: { en: "Sweetest Cuddles 🩵", hi: "प्यारा दुलार 🩵" }
  },
  {
    id: "b4",
    color: "#FAD8C0",
    wish: { en: "Healthy & Bright 🌟", hi: "स्वस्थ व उज्ज्वल भविष्य 🌟" }
  }
];

const GIFT_BOXES = [
  {
    id: "g1",
    label: { en: "Royal Gift I", hi: "शाही उपहार १" },
    surprise: {
      icon: "👑",
      title: { en: "Tiny Golden Crown", hi: "नन्हा सुनहरा मुकुट" },
      note: {
        en: "May our little prince or princess always walk in grace and joy.",
        hi: "हमारा नन्हा राजकुमार / राजकुमारी सदा सुख और कृपा में पले।"
      }
    }
  },
  {
    id: "g2",
    label: { en: "Royal Gift II", hi: "शाही उपहार २" },
    surprise: {
      icon: "🧸",
      title: { en: "Velvet Teddy Hug", hi: "मखमली टेडी का प्यार" },
      note: {
        en: "Softest bedtime stories and warm family hugs every single night.",
        hi: "हर रात प्यारी लोरियाँ और अपनों का स्नेहभरा दुलार।"
      }
    }
  },
  {
    id: "g3",
    label: { en: "Royal Gift III", hi: "शाही उपहार ३" },
    surprise: {
      icon: "🎶",
      title: { en: "Lullaby Music Box", hi: "मधुर लोरी संगीत" },
      note: {
        en: "A home forever filled with sweet melodies, laughter, and love.",
        hi: "मधुर धुनों, हँसी और प्रेम से सदा गूँजता हमारा आँगन।"
      }
    }
  }
];

export default function InteractiveCelebration({ lang }) {
  const [poppedIds, setPoppedIds] = useState([]);
  const [openedGifts, setOpenedGifts] = useState([]);
  const [confettiBurst, setConfettiBurst] = useState(0);

  const handlePopBalloon = (id) => {
    if (poppedIds.includes(id)) return;
    setPoppedIds((prev) => [...prev, id]);
    audioEngine.playCharmSound("pop");
  };

  const handleOpenGift = (id) => {
    if (openedGifts.includes(id)) return;
    setOpenedGifts((prev) => [...prev, id]);
    audioEngine.playCharmSound("gift");
  };

  const handleLaunchConfetti = () => {
    setConfettiBurst((c) => c + 1);
    audioEngine.playCelebrationSparkle();
  };

  return (
    <section className="celebration-scene07-section" id="royal-celebration">
      <div className="celebration-golden-aura" aria-hidden="true" />
      <div className="container">
        <motion.div
          className="celebration-royal-courtyard"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="scene-chapter-eyebrow">
            <Sparkles size={11} className="inline-kicker-star" />{" "}
            {lang === "hi" ? "दृश्य ०७ · भव्य शाही उत्सव" : "SCENE 07 · THE GRAND CELEBRATION"}
          </span>

          <h2 className="video-script-heading">
            {lang === "hi" ? "गुब्बारे फोड़ें और उपहार खोलें" : "Pop Balloons & Unwrap Wishes"}
          </h2>

          {/* Interactive Floating Balloons */}
          <div className="balloons-playground">
            {BALLOONS.map((b, idx) => {
              const isPopped = poppedIds.includes(b.id);
              return (
                <div className="balloon-slot" key={b.id}>
                  <AnimatePresence mode="wait">
                    {!isPopped ? (
                      <motion.button
                        key="balloon"
                        type="button"
                        className="floating-balloon-btn"
                        style={{
                          "--balloon-color": b.color,
                          animationDelay: `${idx * 0.45}s`
                        }}
                        onClick={() => handlePopBalloon(b.id)}
                        whileHover={{ scale: 1.12 }}
                        whileTap={{ scale: 0.85 }}
                        aria-label="Pop pastel balloon for a wish"
                      >
                        <span className="balloon-orb" />
                        <span className="balloon-string" />
                      </motion.button>
                    ) : (
                      <motion.div
                        key="wish"
                        className="popped-balloon-wish"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                      >
                        {b.wish[lang]}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {poppedIds.length > 0 && (
            <button
              type="button"
              className="refill-balloons-btn"
              onClick={() => setPoppedIds([])}
            >
              <RotateCcw size={12} />
              <span>{lang === "hi" ? "गुब्बारे फिर से लाएँ" : "Float Balloons Again"}</span>
            </button>
          )}

          {/* Clickable Royal Gift Boxes */}
          <div className="royal-gifts-grid">
            {GIFT_BOXES.map((box) => {
              const isOpen = openedGifts.includes(box.id);
              return (
                <motion.button
                  key={box.id}
                  type="button"
                  className={`royal-gift-box ${isOpen ? "is-open" : ""}`}
                  onClick={() => handleOpenGift(box.id)}
                  whileHover={!isOpen ? { y: -4, scale: 1.03 } : {}}
                  whileTap={{ scale: 0.96 }}
                >
                  {!isOpen ? (
                    <div className="gift-closed-face">
                      <span className="gift-lid-ribbon" />
                      <Gift size={28} />
                      <strong>{box.label[lang]}</strong>
                      <small>{lang === "hi" ? "खोलने के लिए टैप करें" : "Tap to unwrap"}</small>
                    </div>
                  ) : (
                    <motion.div
                      className="gift-open-face"
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                    >
                      <span className="gift-surprise-icon">{box.surprise.icon}</span>
                      <strong>{box.surprise.title[lang]}</strong>
                      <p>{box.surprise.note[lang]}</p>
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Confetti Explosion Trigger */}
          <div className="celebration-confetti-zone">
            <MagneticButton className="save-date-gold-pill" onClick={handleLaunchConfetti}>
              <Sparkles size={15} />
              <span>
                {lang === "hi" ? "शाही उत्सव की बधाई छोड़ें 🎉" : "Launch Royal Confetti 🎉"}
              </span>
            </MagneticButton>

            {confettiBurst > 0 && (
              <div key={confettiBurst} className="rsvp-confetti-layer" aria-hidden="true">
                {Array.from({ length: 26 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="confetti-piece"
                    style={{
                      left: `${4 + ((idx * 3.7) % 92)}%`,
                      animationDelay: `${(idx % 5) * 0.08}s`,
                      color: ["#D4AF37", "#E899B0", "#F6DF96", "#A8D5F2", "#FCE8DA"][idx % 5]
                    }}
                  >
                    {idx % 3 === 0 ? "♥" : idx % 2 === 0 ? "✦" : "★"}
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
