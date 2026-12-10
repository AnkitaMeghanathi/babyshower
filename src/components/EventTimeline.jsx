import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Music2, Heart, Camera, Utensils, Flower2 } from "lucide-react";
import { eventConfig } from "../config/eventConfig";

const ICON_MAP = {
  sparkles: Sparkles,
  lotus: Flower2,
  music: Music2,
  heart: Heart,
  camera: Camera,
  utensils: Utensils
};

export default function EventTimeline({ lang, t }) {
  return (
    <section className="section-ivory timeline-section" id="timeline">
      <div className="container">
        <motion.div
          className="section-heading-block"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-kicker">
            <Sparkles size={13} />
            {t.timeline.kicker}
            <Sparkles size={13} />
          </span>
          <h2>{t.timeline.title}</h2>
          <p className="section-subtitle">{t.timeline.subtitle}</p>
        </motion.div>

        <div className="ritual-timeline">
          <div className="timeline-spine" aria-hidden="true" />
          {eventConfig.timeline.map((item, idx) => {
            const IconComp = ICON_MAP[item.icon] || Sparkles;
            return (
              <motion.div
                key={item.id}
                className="ritual-item"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
              >
                <div className="ritual-marker">
                  <IconComp size={18} />
                </div>

                <div className="ritual-card tilt-card">
                  <div className="ritual-card-top">
                    <span className="ritual-time">{item.time[lang]}</span>
                    <span className="ritual-index">0{idx + 1}</span>
                  </div>
                  <h3>{item.title[lang]}</h3>
                  <p>{item.description[lang]}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
