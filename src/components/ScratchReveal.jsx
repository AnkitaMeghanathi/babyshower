import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Clock3, Eye, BookmarkCheck } from "lucide-react";
import { eventConfig } from "../config/eventConfig";
import { audioEngine } from "../utils/audioEngine";
import { downloadCalendarICS } from "../utils/calendarUtils";

export default function ScratchReveal({ lang, t }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const strokeCountRef = useRef(0);
  const [revealed, setRevealed] = useState(false);
  const [savedCalendar, setSavedCalendar] = useState(false);

  const paintDiaperFoil = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(250, Math.floor(rect.width));
    const height = Math.max(175, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Soft Pastel Pearl-Pink & Sky Diaper Foil Texture
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#F9E9EE");
    grad.addColorStop(0.5, "#F2DCE5");
    grad.addColorStop(1, "#E8D5E8");

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle polka dots
    ctx.fillStyle = "rgba(212, 175, 55, 0.25)";
    for (let x = 22; x < width; x += 28) {
      for (let y = 20; y < height; y += 26) {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Center prompt
    ctx.fillStyle = "#5B3D4E";
    ctx.textAlign = "center";
    ctx.font = "700 22px 'Cormorant Garamond', 'Noto Serif Devanagari', serif";
    ctx.fillText(t.diaperPrompt, width / 2, height / 2 - 4);

    ctx.font = "500 13px 'Plus Jakarta Sans', 'Noto Serif Devanagari', sans-serif";
    ctx.fillStyle = "rgba(91, 61, 78, 0.8)";
    ctx.fillText(t.diaperSub, width / 2, height / 2 + 22);
  };

  useEffect(() => {
    if (revealed) return;
    paintDiaperFoil();

    const handleResize = () => {
      if (!revealed) paintDiaperFoil();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [lang, revealed]);

  const checkScratchProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);

    let transparentPixels = 0;
    const step = 32;
    let totalSampled = 0;
    for (let i = 3; i < data.length; i += step) {
      totalSampled += 1;
      if (data[i] < 40) transparentPixels += 1;
    }

    if (totalSampled > 0 && transparentPixels / totalSampled >= 0.36) {
      triggerReveal();
    }
  };

  const triggerReveal = () => {
    if (revealed) return;
    setRevealed(true);
    audioEngine.playCelebrationSparkle();
  };

  const getRelativePoint = (event) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  };

  const scratchAt = (point) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const dpr = canvas.width / parseFloat(canvas.style.width || canvas.width);

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 42;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(point.x, point.y);
      ctx.stroke();
    } else {
      ctx.arc(point.x, point.y, 21, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPointRef.current = point;
    strokeCountRef.current += 1;
    if (strokeCountRef.current % 7 === 0) {
      checkScratchProgress();
    }
  };

  const handlePointerDown = (e) => {
    if (revealed) return;
    isDrawingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    lastPointRef.current = null;
    scratchAt(getRelativePoint(e));
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || revealed) return;
    scratchAt(getRelativePoint(e));
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkScratchProgress();
  };

  const handleSaveDate = () => {
    setSavedCalendar(true);
    downloadCalendarICS(lang);
    window.setTimeout(() => setSavedCalendar(false), 3000);
  };

  return (
    <div className="diaper-scratch-section">
      <h3 className="scratch-script-title">{t.scratchTitle}</h3>
      <p className="scratch-sub-caption">{t.scratchSub}</p>

      {/* Cute Diaper-Shaped Scratch Card Container */}
      <div className="diaper-card-frame">
        {/* Pastel Side Diaper Tabs with Safety-Pin Hearts */}
        <span className="diaper-tab tab-left" aria-hidden="true">🩷</span>
        <span className="diaper-tab tab-right" aria-hidden="true">🩵</span>

        <div className={`diaper-scratch-surface ${revealed ? "is-revealed" : ""}`} ref={containerRef}>
          <div className="diaper-revealed-content">
            <span className="diaper-invited-label">{t.revealedPrefix}</span>
            <strong className="diaper-date-big">{eventConfig.event.date[lang]}</strong>
            <span className="diaper-time-line">
              <Clock3 size={13} /> {eventConfig.event.time[lang]}
            </span>
          </div>

          <motion.canvas
            ref={canvasRef}
            className="scratch-canvas"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            animate={revealed ? { opacity: 0, scale: 1.03, pointerEvents: "none" } : { opacity: 1 }}
            transition={{ duration: 0.6 }}
            aria-label={t.diaperPrompt}
          />
        </div>
      </div>

      <div className="diaper-action-buttons">
        {!revealed && (
          <button type="button" className="reveal-date-ghost-btn" onClick={triggerReveal}>
            <Eye size={14} />
            <span>{t.tapRevealBtn}</span>
          </button>
        )}

        <button type="button" className="save-date-gold-pill" onClick={handleSaveDate}>
          <BookmarkCheck size={15} />
          <span>{t.saveDateBtn}</span>
        </button>
      </div>

      {savedCalendar && (
        <p className="diaper-saved-note">
          <CalendarDays size={13} /> {eventConfig.event.date[lang]} saved (.ics)
        </p>
      )}
    </div>
  );
}
