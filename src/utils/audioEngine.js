/**
 * HTML5 Web Audio API Synthesizer for Royal Kingdom Experience:
 * - Royal Palace Door unlock & resonant swell
 * - Soft Magical Piano + Orchestral Pad + Gentle Flute Ambience
 * - Sparkle chimes, gift box surprise & balloon pop effects
 */

class DivineAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.loopTimer = null;
    this.droneOscillators = [];
    this.stepIndex = 0;
  }

  ensureContext() {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.28;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playSealOpenChime() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;

    const now = ctx.currentTime;
    const freqs = [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98];

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      const start = now + idx * 0.085;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.2, start + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.8);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + 1.85);
    });
  }

  playRoyalDoorSequence() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;

    const now = ctx.currentTime;

    // 1. Palace latch click + deep warm orchestral swell
    const swellOsc = ctx.createOscillator();
    const swellFilter = ctx.createBiquadFilter();
    const swellGain = ctx.createGain();
    swellOsc.type = "triangle";
    swellOsc.frequency.setValueAtTime(98.0, now + 0.05);
    swellOsc.frequency.exponentialRampToValueAtTime(146.83, now + 1.4);

    swellFilter.type = "lowpass";
    swellFilter.frequency.setValueAtTime(220, now + 0.05);
    swellFilter.frequency.linearRampToValueAtTime(560, now + 1.15);

    swellGain.gain.setValueAtTime(0.0001, now + 0.05);
    swellGain.gain.linearRampToValueAtTime(0.2, now + 0.5);
    swellGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

    swellOsc.connect(swellFilter);
    swellFilter.connect(swellGain);
    swellGain.connect(this.masterGain);
    swellOsc.start(now + 0.05);
    swellOsc.stop(now + 2.25);

    // 2. Magical ascending harp & piano sparkles
    const chimeFreqs = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    chimeFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = now + 0.35 + idx * 0.16;
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.18, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.8);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + 1.85);
    });
  }

  playCelebrationSparkle() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const now = ctx.currentTime;
    const notes = [587.33, 739.99, 880.0, 1174.66, 1479.98];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      const start = now + idx * 0.07;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.18, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.1);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + 1.15);
    });
  }

  playCharmSound(type) {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const now = ctx.currentTime;

    const noteSets = {
      matki: [659.25, 783.99, 1046.5],
      mayur: [783.99, 987.77, 1318.51],
      bansuri: [523.25, 587.33, 659.25, 880.0],
      flip: [587.33, 880.0],
      pop: [987.77, 1318.51],
      gift: [523.25, 659.25, 783.99, 1046.5, 1318.51]
    };
    const notes = noteSets[type] || noteSets.matki;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type === "bansuri" || type === "gift" ? "sine" : "triangle";
      const start = now + idx * 0.08;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.16, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.75);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + 0.8);
    });
  }

  /**
   * Soft Magical Piano Key + Subtle Orchestral Shimmer
   */
  playPianoNote(freq, duration = 1.9, volume = 0.075) {
    const ctx = this.ctx;
    if (!ctx || this.isMuted || !this.isPlaying) return;
    const now = ctx.currentTime;

    const fundamental = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    fundamental.type = "sine";
    fundamental.frequency.setValueAtTime(freq, now);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overGain = ctx.createGain();
    overGain.gain.value = 0.16;

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(680, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(volume * 0.35, now + 0.45);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    fundamental.connect(filter);
    overtone.connect(overGain);
    overGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    fundamental.start(now);
    overtone.start(now);
    fundamental.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  startOrchestralPad() {
    const ctx = this.ctx;
    if (!ctx || this.droneOscillators.length > 0) return;

    // Warm C major9 orchestral string pad (C3, G3, D4, E4)
    const freqs = [130.81, 196.0, 293.66, 329.63];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.value = f;

      filter.type = "lowpass";
      filter.frequency.value = 460;

      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.04 : 0.018, ctx.currentTime + 1.8);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      this.droneOscillators.push({ osc, gain });
    });
  }

  stopOrchestralPad() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.droneOscillators.forEach(({ osc, gain }) => {
      try {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(gain.gain.value || 0.02, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
        osc.stop(now + 0.4);
      } catch {
        // ignore
      }
    });
    this.droneOscillators = [];
  }

  startAmbientMusic() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.isPlaying) return;

    this.isPlaying = true;
    this.isMuted = false;
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(0.28, ctx.currentTime, 0.2);
    }
    this.startOrchestralPad();

    // Fairytale music-box / soft piano melody
    const melody = [
      { freq: 523.25, dur: 1.5 },
      { freq: 659.25, dur: 1.4 },
      { freq: 783.99, dur: 1.8 },
      { freq: 987.77, dur: 1.6 },
      { freq: 880.0, dur: 1.7 },
      { freq: 783.99, dur: 1.5 },
      { freq: 659.25, dur: 1.6 },
      { freq: 587.33, dur: 1.4 },
      { freq: 523.25, dur: 2.1 },
      { freq: 659.25, dur: 1.5 },
      { freq: 783.99, dur: 1.7 },
      { freq: 1046.5, dur: 2.3 }
    ];

    const scheduleNext = () => {
      if (!this.isPlaying) return;
      const note = melody[this.stepIndex % melody.length];
      this.playPianoNote(note.freq, note.dur, 0.075);
      this.stepIndex += 1;
      this.loopTimer = window.setTimeout(scheduleNext, note.dur * 780);
    };

    scheduleNext();
  }

  stopAmbientMusic() {
    this.isPlaying = false;
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    this.stopOrchestralPad();
  }

  toggleMute() {
    const ctx = this.ensureContext();
    if (!this.isPlaying) {
      this.startAmbientMusic();
      return true;
    }
    this.isMuted = !this.isMuted;
    if (ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.28, ctx.currentTime, 0.15);
    }
    return !this.isMuted;
  }
}

export const audioEngine = new DivineAudioEngine();
