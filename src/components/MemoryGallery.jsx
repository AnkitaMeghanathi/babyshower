import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { eventConfig } from "../config/eventConfig";

export default function MemoryGallery({ lang, t }) {
  const photos = eventConfig.gallery;
  const [activeIndex, setActiveIndex] = useState(null);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  const handleNext = () => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length));
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + photos.length) % photos.length
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  return (
    <section className="gallery-scrapbook-section" id="gallery">
      <div className="container">
        <motion.div
          className="gallery-scrapbook-spread"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
        >
          <div className="gallery-editorial-header">
            <span className="scene-chapter-eyebrow">
              <Sparkles size={11} className="inline-kicker-star" /> {t.gallery.kicker}
            </span>
            <h2 className="video-script-heading">{t.gallery.title}</h2>
            <p className="gallery-shell-sub">{t.gallery.subtitle}</p>
          </div>

          <div className="fairytale-gallery-grid">
            {photos.map((photo, idx) => (
              <motion.button
                key={photo.id}
                type="button"
                className="fairytale-photo-tile"
                onClick={() => setActiveIndex(idx)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.06 }}
                whileHover={{ y: -4 }}
                aria-label={photo.caption[lang]}
              >
                <div
                  className="fairytale-photo-media"
                  style={{ aspectRatio: photo.aspect }}
                >
                  <img
                    src={photo.url}
                    alt={photo.caption[lang]}
                    loading="lazy"
                    style={{ objectPosition: photo.objectPosition || "center center" }}
                  />
                  <span className="fairytale-photo-tag">{photo.tag[lang]}</span>
                  <span className="polaroid-zoom-pill">
                    <ZoomIn size={13} />
                  </span>
                </div>
                <span className="fairytale-photo-caption">{photo.caption[lang]}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption[lang]}
          >
            <motion.div
              className="lightbox-frame"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setActiveIndex(null)}
                aria-label={t.gallery.closeLightbox}
              >
                <X size={20} />
              </button>

              <div className="lightbox-media">
                <img src={activePhoto.url} alt={activePhoto.caption[lang]} />
              </div>

              <div className="lightbox-footer">
                <p>{activePhoto.caption[lang]}</p>
                <div className="lightbox-controls">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={t.gallery.prev}
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <span>
                    {activeIndex + 1} / {photos.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={t.gallery.next}
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
