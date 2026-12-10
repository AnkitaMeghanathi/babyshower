import React from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function MusicPlayer({ isPlaying, onToggle, labels, compact = false }) {
  return (
    <button
      type="button"
      className={`music-toggle-btn ${isPlaying ? "playing" : ""} ${compact ? "compact" : ""}`}
      onClick={onToggle}
      aria-label={isPlaying ? labels.mute : labels.play}
      title={isPlaying ? labels.mute : labels.play}
    >
      <span className="music-icon-wrap">
        {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
      </span>
      {!compact && (
        <span className="music-label">
          {isPlaying ? labels.playingLabel : labels.play}
        </span>
      )}
      <span className={`music-bars ${isPlaying ? "active" : ""}`} aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}
