import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LotusSVG, MandalaAura } from "./DivineArt";

export default function LoadingScreen({ visible, text }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: "easeInOut" } }}
          role="status"
          aria-live="polite"
        >
          <div className="loading-mandala-wrap">
            <MandalaAura size={240} opacity={0.45} className="spin-slow" />
            <motion.div
              className="loading-lotus-core"
              animate={{ scale: [0.92, 1.06, 0.92], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <LotusSVG size={62} color="#F6D6DE" />
            </motion.div>
          </div>
          <p className="loading-mantra">॥ राधे राधे ॥</p>
          <p className="loading-caption">{text}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
