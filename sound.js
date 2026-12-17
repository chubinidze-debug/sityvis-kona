// Lightweight Web Audio API sound synthesizer (zero external audio files)

class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
  }

  _getCtx() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _tone(freq, duration, type = 'sine', gainVal = 0.06, delay = 0) {
    const ctx = this._getCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playKey() {
    this._tone(440, 0.045, 'triangle', 0.04);
  }

  playDelete() {
    this._tone(270, 0.05, 'triangle', 0.035);
  }

  playError() {
    this._tone(175, 0.11, 'sawtooth', 0.04, 0);
    this._tone(140, 0.14, 'sawtooth', 0.04, 0.09);
  }

  playHintBuy() {
    this._tone(880, 0.08, 'sine', 0.05, 0);
    this._tone(1318.5, 0.16, 'sine', 0.055, 0.07);
  }

  playWin() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this._tone(n, 0.22, 'triangle', 0.065, idx * 0.085);
    });
  }

  playMilestone() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this._tone(n, 0.28, 'triangle', 0.07, idx * 0.08);
    });
  }

  playAlarmSiren() {
    this._tone(960, 0.22, 'sawtooth', 0.14, 0);
    this._tone(680, 0.22, 'sawtooth', 0.14, 0.23);
    this._tone(960, 0.22, 'sawtooth', 0.14, 0.46);
  }
}

export const soundFX = new SoundFX();
