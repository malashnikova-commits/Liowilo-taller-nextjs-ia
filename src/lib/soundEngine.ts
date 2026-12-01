"use client";

export interface SoundEngineConfig {
  enabled?: boolean;
  volume?: number;
}

type OscillatorWave = OscillatorType;

type AudioContextWindow = Window & {
  AudioContext?: typeof AudioContext;
  webkitAudioContext?: typeof AudioContext;
};

class ProceduralSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private volume = 0.65;

  configure(config: SoundEngineConfig): void {
    if (typeof config.enabled === "boolean") {
      this.enabled = config.enabled;
    }
    if (typeof config.volume === "number" && Number.isFinite(config.volume)) {
      this.volume = Math.min(1, Math.max(0, config.volume));
    }
  }

  private ensure(): AudioContext | null {
    if (typeof window === "undefined" || !this.enabled || this.volume <= 0) {
      return null;
    }
    if (!this.ctx) {
      const win = window as AudioContextWindow;
      const AC = win.AudioContext ?? win.webkitAudioContext;
      if (AC) {
        this.ctx = new AC();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(
    freq: number,
    dur = 0.08,
    type: OscillatorWave = "sine",
    gainVal = 0.16,
    delay = 0
  ): void {
    const ctx = this.ensure();
    if (!ctx) return;

    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);

    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(
      Math.max(0.001, gainVal * this.volume),
      t + 0.012
    );
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(g);
    g.connect(ctx.destination);

    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  click(): void {
    this.tone(540, 0.05, "triangle", 0.13);
  }

  swipe(ok = true): void {
    this.tone(ok ? 460 : 280, 0.09, "sine", 0.14, 0);
    this.tone(ok ? 690 : 190, 0.11, "triangle", 0.12, 0.04);
  }

  combo(n = 1): void {
    const clamped = Math.min(12, Math.max(0, n));
    const f = 440 * Math.pow(1.06, clamped);
    this.tone(f, 0.09, "triangle", 0.17, 0);
    this.tone(f * 1.25, 0.11, "sine", 0.15, 0.05);
  }

  coin(): void {
    this.tone(987.77, 0.07, "sine", 0.16, 0);
    this.tone(1318.51, 0.15, "sine", 0.18, 0.06);
  }

  error(): void {
    this.tone(185, 0.11, "sawtooth", 0.11, 0);
    this.tone(145, 0.15, "sawtooth", 0.09, 0.07);
  }

  levelUp(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this.tone(f, 0.18, "triangle", 0.2, i * 0.08);
    });
  }
}

export const soundEngine = new ProceduralSoundEngine();
