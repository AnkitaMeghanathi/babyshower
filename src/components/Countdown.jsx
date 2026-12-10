import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarPlus, Download } from "lucide-react";
import { eventConfig } from "../config/eventConfig";
import { buildGoogleCalendarUrl, downloadCalendarICS } from "../utils/calendarUtils";

function computeRemaining(targetIso) {
  const distance = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(distance) || distance <= 0) {
    return { days: "00", hours: "00", minutes: "00", seconds: "00" };
  }
  return {
    days: String(Math.floor(distance / 86400000)).padStart(2, "0"),
    hours: String(Math.floor((distance % 86400000) / 3600000)).padStart(2, "0"),
    minutes: String(Math.floor((distance % 3600000) / 60000)).padStart(2, "0"),
    seconds: String(Math.floor((distance % 60000) / 1000)).padStart(2, "0")
  };
}

export default function Countdown({ lang, t }) {
  const [timeLeft, setTimeLeft] = useState(() => computeRemaining(eventConfig.eventIsoDate));
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeRemaining(eventConfig.eventIsoDate));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { key: "days", value: timeLeft.days, label: t.countdown.days },
    { key: "hours", value: timeLeft.hours, label: t.countdown.hours },
    { key: "minutes", value: timeLeft.minutes, label: t.countdown.minutes },
    { key: "seconds", value: timeLeft.seconds, label: t.countdown.seconds }
  ];

  const handleDownloadIcs = () => {
    downloadCalendarICS(lang);
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 3500);
  };

  return (
    <section className="countdown-editorial-section" id="save-the-date">
      <div className="container">
        <motion.div
          className="countdown-editorial-sanctum"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="scene-chapter-eyebrow">{t.countdown.kicker}</span>
          <p className="countdown-date-highlight">{eventConfig.event.fullDate[lang]} · {eventConfig.event.time[lang]}</p>

          <div className="video-countdown-grid" role="timer" aria-label="Event Countdown">
            {units.map((unit) => (
              <div className="video-count-box" key={unit.key}>
                <strong>{unit.value}</strong>
                <span>{unit.label}</span>
              </div>
            ))}
          </div>

          <div className="video-calendar-links">
            <a
              className="cal-mini-link"
              href={buildGoogleCalendarUrl(lang)}
              target="_blank"
              rel="noreferrer"
            >
              <CalendarPlus size={13} />
              <span>{t.countdown.addGoogle}</span>
            </a>
            <button type="button" className="cal-mini-link" onClick={handleDownloadIcs}>
              <Download size={13} />
              <span>{t.countdown.downloadIcs}</span>
            </button>
          </div>

          {savedToast && <p className="pearl-saved-toast">{t.countdown.savedToast}</p>}
        </motion.div>
      </div>
    </section>
  );
}
