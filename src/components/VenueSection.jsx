import React, { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { eventConfig } from "../config/eventConfig";

export default function VenueSection({ lang, t }) {
  const [showMap, setShowMap] = useState(false);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const venuePhotos = eventConfig.venue.photos;
  const activePhoto = venuePhotos[activePhotoIdx] || venuePhotos[0];

  return (
    <section className="venue-palace-section" id="venue">
      <div className="container">
        <motion.div
          className="venue-split-showcase"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="venue-editorial-info">
            <span className="scene-chapter-eyebrow">{t.venue.kicker}</span>
            <h2 className="video-script-heading">{t.venue.title}</h2>

            <h3 className="venue-name-serif">{eventConfig.venue.name[lang]}</h3>
            <p className="venue-address-line">{eventConfig.venue.address[lang]}</p>
            <p className="venue-landmark-line">{eventConfig.venue.landmark[lang]}</p>

            {/* Local Venue Photo Switcher Pills */}
            <div className="venue-scene-pills" role="tablist" aria-label="Venue views">
              {venuePhotos.map((vp, idx) => (
                <button
                  key={vp.id}
                  type="button"
                  role="tab"
                  aria-selected={!showMap && activePhotoIdx === idx}
                  className={`venue-scene-pill ${!showMap && activePhotoIdx === idx ? "active" : ""}`}
                  onClick={() => {
                    setActivePhotoIdx(idx);
                    setShowMap(false);
                  }}
                >
                  {vp.label[lang]}
                </button>
              ))}
            </div>

            <div className="venue-dual-pills">
              <a
                className="btn-royal-peacock-pill"
                href={eventConfig.venue.mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={14} />
                <span>{t.venue.openMaps}</span>
              </a>

              <a className="btn-ivory-outline-pill" href={`tel:${eventConfig.venue.hostPhone}`}>
                <span>{t.venue.callHost}</span>
              </a>
            </div>
          </div>

          {/* 16:9 Toggleable Venue Photo / Interactive Google Map */}
          <div className="venue-visual-column">
            <div className="venue-toggle-frame ratio-16-9">
              {!showMap ? (
                <img
                  src={activePhoto.url}
                  alt={`${eventConfig.venue.name[lang]} - ${activePhoto.label[lang]}`}
                  loading="lazy"
                />
              ) : (
                <iframe
                  title={`Map to ${eventConfig.venue.name[lang]}`}
                  src={eventConfig.venue.embedMapUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              )}

              <button
                type="button"
                className="venue-map-toggle-pill"
                onClick={() => setShowMap((prev) => !prev)}
              >
                {showMap ? t.venue.tapForPhoto : t.venue.tapForMap}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
