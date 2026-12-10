import React from "react";
import { Volume2, VolumeX, Music2 } from "lucide-react";

/**
 * AudioController
 * Optional magical piano & orchestral ambience control.
 * Audio never autoplays before user interaction and supports smooth fade-in/out.
 */
export default function AudioController({
  isPlaying,
  onToggle,
  promptLabel,
  playingLabel,
  muteLabel,
  playLabel,
  variant = "pill"
}) {
  if (variant === "fab") {
    return (
      <button
        type="button"
        className={`floating-music-fab heavenly-audio-fab ${isPlaying ? "playing" : ""}`}
        onClick={onToggle}
        aria-label={isPlaying ? muteLabel : playLabel}
        title={isPlaying ? muteLabel : playLabel}
      >
        {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`heavenly-audio-pill ${isPlaying ? "is-playing" : ""}`}
      onClick={onToggle}
      aria-label={isPlaying ? muteLabel : playLabel}
    >
      {isPlaying ? <Volume2 size={14} /> : <Music2 size={14} />}
      <span>{isPlaying ? playingLabel : promptLabel}</span>
    </button>
  );
}
