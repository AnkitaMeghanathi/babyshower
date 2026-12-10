import React from "react";
import { motion } from "framer-motion";
import ScratchReveal from "./ScratchReveal";
import { eventConfig } from "../config/eventConfig";

export default function BlessingSection({ lang, t }) {
  return (
    <section className="video-blessing-section" id="blessings">
      <div className="container">
        <motion.div
          className="video-blessing-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <p className="video-card-sanskrit">{eventConfig.sanskritBlessing}</p>

          <p className="video-blessing-quote">
            {t.blessing.quote} <span aria-hidden="true">🦋</span>
          </p>

          <ScratchReveal lang={lang} t={t.blessing} />
        </motion.div>
      </div>
    </section>
  );
}
