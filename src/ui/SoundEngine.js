/**
 * Zero-dependency Web Audio API procedural SFX synthesizer.
 */
export class SoundEngine {
  constructor(muted = false) {
    this.muted = Boolean(muted);
    this.ctx = null;
  }

  ensureContext() {
    if (this.muted || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.muted) {
      this.suspend();
    }
  }

  suspend() {
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
  }

  resume() {
    if (!this.muted && this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  tone(freq, duration = 0.09, type = 'triangle', volume = 0.08, startOffset = 0, endFreq = null) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  playClick() {
    this.tone(520, 0.05, 'triangle', 0.06, 0, 740);
  }

  playSwipe(side = 'right') {
    if (side === 'left') {
      this.tone(360, 0.11, 'sine', 0.07, 0, 210);
    } else {
      this.tone(320, 0.11, 'sine', 0.07, 0, 520);
    }
  }

  playQuip() {
    this.tone(620, 0.06, 'triangle', 0.05, 0, 780);
    this.tone(780, 0.07, 'triangle', 0.04, 0.05, 920);
  }

  playKaiju() {
    this.tone(120, 0.34, 'sawtooth', 0.07, 0, 52);
    this.tone(92, 0.28, 'square', 0.04, 0.06, 44);
  }

  playRetaliation() {
    this.tone(440, 0.12, 'sawtooth', 0.07, 0, 320);
    this.tone(440, 0.12, 'sawtooth', 0.07, 0.14, 300);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => this.tone(n, 0.16, 'triangle', 0.08, idx * 0.1));
  }

  playGameOver() {
    const notes = [392, 370, 349.23, 311.13];
    notes.forEach((n, idx) =>
      this.tone(n, idx === 3 ? 0.42 : 0.16, 'sawtooth', 0.06, idx * 0.17, idx === 3 ? 280 : null)
    );
  }
}
