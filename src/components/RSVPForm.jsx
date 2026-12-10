import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, MessageCircle, RotateCcw, Minus, Plus } from "lucide-react";
import { eventConfig } from "../config/eventConfig";
import { getSavedBlessings, submitRSVP } from "../services/rsvpService";
import { audioEngine } from "../utils/audioEngine";

const MAX_BLESSING_LEN = 300;

export default function RSVPForm({ lang, t }) {
  const [form, setForm] = useState({
    name: "",
    attendance: "yes",
    guests: 2,
    blessing: ""
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedEntry, setSubmittedEntry] = useState(null);
  const [blessingsWall, setBlessingsWall] = useState(() => getSavedBlessings());

  const confettiPieces = useMemo(
    () =>
      Array.from({ length: 24 }, (_, idx) => ({
        id: idx,
        left: `${6 + ((idx * 3.8) % 88)}%`,
        delay: `${(idx % 5) * 0.12}s`,
        color: ["#E899B0", "#D4AF37", "#145374", "#F8DCE4", "#FCE8DA"][idx % 5],
        isHeart: idx % 2 === 0
      })),
    []
  );

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    const clamped =
      name === "blessing" ? value.slice(0, MAX_BLESSING_LEN) : value;
    setForm((prev) => ({ ...prev, [name]: clamped }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const adjustGuests = (delta) => {
    setForm((prev) => ({
      ...prev,
      guests: Math.max(1, Math.min(10, prev.guests + delta))
    }));
  };

  const handleQuickBlessing = (chipText) => {
    setForm((prev) => {
      const current = prev.blessing.trim();
      if (!current) return { ...prev, blessing: chipText.slice(0, MAX_BLESSING_LEN) };
      if (current.includes(chipText)) return prev;
      return {
        ...prev,
        blessing: `${current} ${chipText}`.slice(0, MAX_BLESSING_LEN)
      };
    });
    if (errors.blessing) {
      setErrors((prev) => ({ ...prev, blessing: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = t.rsvp.errors.nameRequired;
    if (!form.blessing.trim()) nextErrors.blessing = t.rsvp.errors.blessingRequired;
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildDirectWhatsAppWishUrl = (entryLike) => {
    const guestName =
      (entryLike.name || "").trim() || (lang === "hi" ? "शुभचिंतक" : "A Well-Wisher");
    const wishText =
      (entryLike.blessing || "").trim() || eventConfig.quickBlessings[0][lang];
    const attendText = t.rsvp.options[entryLike.attendance] || t.rsvp.options.yes;
    const guestCount = entryLike.attendance === "no" ? "0" : String(entryLike.guests || 1);

    const msg =
      lang === "hi"
        ? `॥ राधे राधे ॥\n\n*${guestName}* की ओर से गोद भराई की शुभकामनाएँ:\n“${wishText}”\nउपस्थिति: ${attendText} (${guestCount} अतिथि)`
        : `॥ राधे राधे ॥\n\nBlessing & RSVP from *${guestName}*:\n“${wishText}”\nAttendance: ${attendText} (${guestCount} guest(s))`;

    return `https://wa.me/${eventConfig.venue.hostWhatsApp}?text=${encodeURIComponent(msg)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || submitting) return;

    setSubmitting(true);
    try {
      const { entry, allBlessings } = await submitRSVP({
        ...form,
        guests: String(form.guests),
        language: lang
      });
      setBlessingsWall(allBlessings);
      setSubmittedEntry(entry);
      audioEngine.playCelebrationSparkle();
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedEntry(null);
    setForm({ name: "", attendance: "yes", guests: 2, blessing: "" });
    setErrors({});
  };

  return (
    <section className="rsvp-sanctuary-section" id="rsvp">
      <div className="container">
        <motion.div
          className="rsvp-royal-pavilion"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="video-kicker">{t.rsvp.kicker}</span>
          <h2 className="video-script-heading">{t.rsvp.title}</h2>
          <p className="video-rsvp-deadline">
            {t.rsvp.subtitle} <strong>{eventConfig.event.rsvpDeadline[lang]}</strong>
          </p>

          <AnimatePresence mode="wait">
            {submittedEntry ? (
              <motion.div
                key="success"
                className="rsvp-success-card confetti-stage"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="rsvp-confetti-layer" aria-hidden="true">
                  {confettiPieces.map((c) => (
                    <span
                      key={c.id}
                      className="confetti-piece"
                      style={{ left: c.left, animationDelay: c.delay, color: c.color }}
                    >
                      {c.isHeart ? "♥" : "✦"}
                    </span>
                  ))}
                </div>

                <CheckCircle2 size={42} className="success-celebration-icon" />
                <h3>{t.rsvp.success.title}</h3>
                <p className="success-desc">
                  {submittedEntry.attendance === "yes"
                    ? t.rsvp.success.bodyYes
                    : submittedEntry.attendance === "maybe"
                    ? t.rsvp.success.bodyMaybe
                    : t.rsvp.success.bodyNo}
                </p>

                <div className="submitted-summary-pill">
                  <strong>{submittedEntry.name}</strong>
                  <span>“{submittedEntry.blessing}”</span>
                </div>

                <div className="success-actions">
                  <a
                    className="btn-whatsapp-glow"
                    href={buildDirectWhatsAppWishUrl(submittedEntry)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={15} />
                    <span>{t.rsvp.success.shareOnWhatsApp}</span>
                  </a>
                  <button type="button" className="btn-ivory-outline-pill" onClick={handleReset}>
                    <RotateCcw size={14} />
                    <span>{t.rsvp.success.sendAnother}</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="video-rsvp-form"
                onSubmit={handleSubmit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="form-group">
                  <label htmlFor="rsvp-name">{t.rsvp.nameLabel}</label>
                  <input
                    id="rsvp-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleFieldChange}
                    placeholder={t.rsvp.namePlaceholder}
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label>{t.rsvp.attendingLabel}</label>
                  <div className="video-attendance-pills" role="radiogroup">
                    {["yes", "maybe", "no"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        role="radio"
                        aria-checked={form.attendance === opt}
                        className={`video-attend-pill ${form.attendance === opt ? "active" : ""}`}
                        onClick={() => setForm((prev) => ({ ...prev, attendance: opt }))}
                      >
                        {t.rsvp.options[opt]}
                      </button>
                    ))}
                  </div>
                </div>

                {form.attendance !== "no" && (
                  <div className="form-group">
                    <label>{t.rsvp.guestsLabel}</label>
                    <div className="guest-stepper">
                      <button
                        type="button"
                        onClick={() => adjustGuests(-1)}
                        aria-label="Decrease guests"
                      >
                        <Minus size={15} />
                      </button>
                      <strong>{form.guests}</strong>
                      <button
                        type="button"
                        onClick={() => adjustGuests(1)}
                        aria-label="Increase guests"
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="rsvp-blessing">{t.rsvp.blessingLabel}</label>
                  <div className="quick-chips">
                    {eventConfig.quickBlessings.map((chip) => (
                      <button
                        key={chip.id}
                        type="button"
                        className="blessing-chip"
                        onClick={() => handleQuickBlessing(chip[lang])}
                      >
                        {chip[lang]}
                      </button>
                    ))}
                  </div>

                  <textarea
                    id="rsvp-blessing"
                    name="blessing"
                    rows={3}
                    value={form.blessing}
                    onChange={handleFieldChange}
                    placeholder={t.rsvp.blessingPlaceholder}
                  />
                  <div className="char-count-row">
                    {errors.blessing ? (
                      <span className="field-error">{errors.blessing}</span>
                    ) : (
                      <span />
                    )}
                    <span className="char-counter">
                      {form.blessing.length}/{MAX_BLESSING_LEN}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-royal-peacock-pill full-width"
                  disabled={submitting}
                >
                  {submitting ? t.rsvp.submitting : t.rsvp.submitBtn}
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Blessing Wall */}
          <div className="video-blessing-wall">
            <h3 className="blessing-wall-script">{t.rsvp.wallTitle}</h3>
            <div className="wall-list">
              {blessingsWall.slice(0, 4).map((item) => (
                <div className="wall-item" key={item.id}>
                  <div className="wall-meta-top">
                    <strong>{item.name}</strong>
                    <span>{t.rsvp.options[item.attendance] || t.rsvp.options.yes}</span>
                  </div>
                  <p>“{item.blessing}”</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
