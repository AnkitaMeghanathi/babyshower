import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { eventConfig } from "../config/eventConfig";

export default function DressCode({ lang, t }) {
  const [selectedColorId, setSelectedColorId] = useState(eventConfig.dressCode.colors[0].id);
  const selectedColor =
    eventConfig.dressCode.colors.find((c) => c.id === selectedColorId) ||
    eventConfig.dressCode.colors[0];

  return (
    <section className="dress-atelier-section" id="dress-code">
      <div className="container">
        <motion.div
          className="dress-editorial-atelier"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <span className="scene-chapter-eyebrow">{lang === "hi" ? "पोशाक एवं रंग संगत" : "ROYAL ATTIRE PALETTE"}</span>
          <h3 className="dress-script-title">{t.dress.title}</h3>

          <div className="video-swatch-row" role="list" aria-label="Dress code color swatches">
            {eventConfig.dressCode.colors.map((swatch) => {
              const isSelected = swatch.id === selectedColorId;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  role="listitem"
                  className={`video-swatch-item ${isSelected ? "selected" : ""}`}
                  onClick={() => setSelectedColorId(swatch.id)}
                >
                  <span
                    className="video-swatch-dot"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, ${swatch.accent}, ${swatch.hex})`
                    }}
                  >
                    {isSelected && <Check size={12} strokeWidth={3} />}
                  </span>
                  <span className="video-swatch-name">{swatch.name[lang]}</span>
                </button>
              );
            })}
          </div>

          <p className="dress-feather-note">{t.dress.note}</p>

          <p className="dress-selected-tip">
            <strong>{selectedColor.name[lang]}:</strong> {selectedColor.tip[lang]}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
