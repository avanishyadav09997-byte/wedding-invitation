/**
 * Gentle synthesized Indian classical tanpura & soft chime ambience via Web Audio API.
 * Works completely offline with zero external audio dependencies.
 */
class AmbientWeddingAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private chimeTimer: number | null = null;
  private droneOscs: OscillatorNode[] = [];
  private noteIndex = 0;

  // Soft Raga Yaman-inspired pentatonic frequencies (in Hz, D4 root)
  private readonly melodyNotes = [
    293.66, // Sa (D4)
    329.63, // Re (E4)
    369.99, // Ga (F#4)
    440.0,  // Pa (A4)
    493.88, // Dha (B4)
    554.37, // Ni (C#5)
    587.33, // Sa' (D5)
    440.0,  // Pa
    369.99, // Ga
    329.63, // Re
  ];

  private ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  public start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    if (this.isPlaying) return true;
    this.isPlaying = true;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.14, now + 1.8);

    // Warm tanpura drone (D3 + A3)
    const freqs = [146.83, 220.0, 293.66];
    this.droneOscs = freqs.map((f, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = idx === 2 ? 'sine' : 'triangle';
      osc.frequency.value = f;

      filter.type = 'lowpass';
      filter.frequency.value = 420;

      gain.gain.value = idx === 0 ? 0.22 : idx === 1 ? 0.14 : 0.06;

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain!);
      osc.start();
      return osc;
    });

    // Gentle plucked santoor/chime notes
    const playChime = () => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;
      const t = this.ctx.currentTime;
      const freq = this.melodyNotes[this.noteIndex % this.melodyNotes.length];
      this.noteIndex += 1;

      const osc = this.ctx.createOscillator();
      const harm = this.ctx.createOscillator();
      const env = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.value = freq;
      harm.type = 'triangle';
      harm.frequency.value = freq * 2;

      const harmGain = this.ctx.createGain();
      harmGain.gain.value = 0.08;

      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.28, t + 0.09);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 3.4);

      osc.connect(env);
      harm.connect(harmGain);
      harmGain.connect(env);
      env.connect(this.masterGain);

      osc.start(t);
      harm.start(t);
      osc.stop(t + 3.5);
      harm.stop(t + 3.5);
    };

    playChime();
    this.chimeTimer = window.setInterval(playChime, 2600);
    return true;
  }

  public stop() {
    if (!this.isPlaying || !this.ctx || !this.masterGain) {
      this.isPlaying = false;
      return;
    }

    this.isPlaying = false;
    if (this.chimeTimer !== null) {
      window.clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.9);

    const oscsToStop = this.droneOscs;
    this.droneOscs = [];
    window.setTimeout(() => {
      oscsToStop.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore already stopped oscillator
        }
      });
    }, 950);
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  public getPlaying() {
    return this.isPlaying;
  }
}

export const weddingAudio = new AmbientWeddingAudio();
