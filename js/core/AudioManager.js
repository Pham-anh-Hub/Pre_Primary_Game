// ===== AudioManager.js – Programmatic Sound Effects via Web Audio API =====
export default class AudioManager {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  _ensureContext() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  _playTone(freq, duration, type = 'sine', volume = 0.3) {
    if (!this.enabled) return;
    this._ensureContext();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  playClick() {
    this._playTone(800, 0.08, 'sine', 0.15);
  }

  playCorrect() {
    if (!this.enabled) return;
    this._ensureContext();
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
    notes.forEach((freq, i) => {
      setTimeout(() => this._playTone(freq, 0.25, 'sine', 0.25), i * 120);
    });
  }

  playWrong() {
    this._playTone(250, 0.3, 'square', 0.12);
  }

  playSuccess() {
    if (!this.enabled) return;
    this._ensureContext();
    const notes = [523, 587, 659, 784, 880, 1047]; // C5 D5 E5 G5 A5 C6
    notes.forEach((freq, i) => {
      setTimeout(() => this._playTone(freq, 0.2, 'sine', 0.2), i * 100);
    });
  }

  playStar() {
    this._playTone(1200, 0.15, 'sine', 0.2);
    setTimeout(() => this._playTone(1500, 0.2, 'sine', 0.15), 100);
  }

  playLevelUp() {
    if (!this.enabled) return;
    this._ensureContext();
    const notes = [440, 554, 659, 880];
    notes.forEach((freq, i) => {
      setTimeout(() => this._playTone(freq, 0.3, 'triangle', 0.25), i * 150);
    });
  }

  playEncouragement() {
    this._playTone(440, 0.15, 'triangle', 0.15);
    setTimeout(() => this._playTone(550, 0.2, 'triangle', 0.12), 150);
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }
}
