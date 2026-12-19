/**
 * Lightweight zero-asset procedural Web Audio synthesizer for subtle UI micro-sounds.
 * Strictly opt-in (muted by default) so audio only plays after explicit user interaction.
 */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
    if (this.enabled) {
      this.ensureContext();
      this.playToggle(true);
    }
  }

  ensureContext() {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  tone(freq = 520, duration = 0.045, type = "sine", gainPeak = 0.035, endFreq = null) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  playClick() {
    this.tone(420, 0.035, "triangle", 0.03, 240);
  }

  playKey() {
    const pitch = 680 + Math.random() * 140;
    this.tone(pitch, 0.022, "square", 0.012, 320);
  }

  playChunk() {
    this.tone(587.33, 0.06, "sine", 0.022, 880);
  }

  playToggle(on) {
    if (on) {
      this.tone(440, 0.055, "sine", 0.03, 660);
      setTimeout(() => this.tone(660, 0.08, "sine", 0.025, 880), 45);
    } else {
      this.tone(440, 0.06, "sine", 0.025, 290);
    }
  }

  playSuccess() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      setTimeout(() => this.tone(n, 0.14, "triangle", 0.03), i * 65);
    });
  }
}

export const soundEngine = new SoundEngine();
