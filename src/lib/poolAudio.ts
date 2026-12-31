type PoolSound = 'cue' | 'clack' | 'pocket';

type AudioContextConstructor = typeof AudioContext;

interface VoiceOptions {
  gain?: number;
  playbackRate?: number;
}

const SOUND_URLS: Record<PoolSound, string> = {
  cue: '/sfx/cue.mp3',
  clack: '/sfx/clack.wav',
  pocket: '/sfx/pocket.mp3',
};

const MASTER_GAIN = 0.45;
const MAX_CLACK_VOICES = 8;
const MIN_CLACK_INTERVAL_MS = 25;
const MUTED_STORAGE_KEY = 'globe-pool-table-muted';

function audioContextConstructor(): AudioContextConstructor | undefined {
  if (typeof window === 'undefined') return undefined;

  const audioWindow = window as typeof window & {
    webkitAudioContext?: AudioContextConstructor;
  };

  return audioWindow.AudioContext ?? audioWindow.webkitAudioContext;
}

function readMutedPreference(): boolean {
  try {
    return window.localStorage.getItem(MUTED_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * Lazy Web Audio playback for the pool table. Constructing this module never
 * creates an AudioContext; call unlock() synchronously from a pointer gesture.
 */
class PoolAudio {
  private context: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private buffers = new Map<PoolSound, AudioBuffer>();
  private activeClacks = 0;
  private lastClackAt = -Infinity;
  private muted = false;

  constructor() {
    if (typeof window !== 'undefined') this.muted = readMutedPreference();
  }

  get isSupported(): boolean {
    return audioContextConstructor() !== undefined;
  }

  get isMuted(): boolean {
    return this.muted;
  }

  /** Create/resume the context and start decoding during the first table gesture. */
  unlock(): void {
    const Context = audioContextConstructor();
    if (!Context) return;

    if (!this.context) {
      try {
        this.context = new Context({ latencyHint: 'interactive' });
      } catch {
        return;
      }

      this.masterGain = this.context.createGain();
      this.masterGain.gain.value = this.muted ? 0 : MASTER_GAIN;
      this.masterGain.connect(this.context.destination);
      void this.loadSounds(this.context);
    }

    // Call resume() in the gesture itself, including when an interrupted iOS
    // context already existed before this pointerdown.
    void this.context.resume().catch(() => {
      // A later pointer gesture can retry if the browser declines this resume.
    });
  }

  setMuted(muted: boolean): void {
    this.muted = muted;

    try {
      window.localStorage.setItem(MUTED_STORAGE_KEY, String(muted));
    } catch {
      // Storage can be unavailable in private or restricted browsing contexts.
    }

    if (!this.context || !this.masterGain) return;

    const target = muted ? 0 : MASTER_GAIN;
    this.masterGain.gain.setTargetAtTime(target, this.context.currentTime, 0.015);
  }

  toggleMuted(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  playCue(): void {
    this.startVoice('cue');
  }

  playClack(intensity: number): void {
    const now = performance.now();
    if (now - this.lastClackAt < MIN_CLACK_INTERVAL_MS || this.activeClacks >= MAX_CLACK_VOICES) {
      return;
    }

    const strength = Math.max(0, Math.min(1, intensity));
    if (strength === 0) return;

    const randomDb = Math.random() * 3 - 1.5;
    const source = this.startVoice('clack', {
      gain: strength * 10 ** (randomDb / 20),
      playbackRate: 1 + (Math.random() * 0.08 - 0.04),
    });

    if (!source) return;

    this.lastClackAt = now;
    this.activeClacks += 1;
    source.addEventListener(
      'ended',
      () => {
        this.activeClacks = Math.max(0, this.activeClacks - 1);
      },
      { once: true },
    );
  }

  playPocket(): void {
    this.startVoice('pocket');
  }

  private loadSounds(context: AudioContext): Promise<void> {
    const loads = (Object.entries(SOUND_URLS) as [PoolSound, string][]).map(async ([name, url]) => {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);

        const data = await response.arrayBuffer();
        const buffer = await context.decodeAudioData(data);
        this.buffers.set(name, buffer);
      } catch (error) {
        console.warn(`[poolAudio] Could not load ${url}`, error);
      }
    });

    return Promise.all(loads).then(() => undefined);
  }

  private startVoice(name: PoolSound, options: VoiceOptions = {}): AudioBufferSourceNode | null {
    const context = this.context;
    const buffer = this.buffers.get(name);

    if (!context || !this.masterGain || !buffer || this.muted || context.state !== 'running') {
      return null;
    }

    const source = context.createBufferSource();
    const voiceGain = context.createGain();
    source.buffer = buffer;
    source.playbackRate.value = options.playbackRate ?? 1;
    voiceGain.gain.value = options.gain ?? 1;

    source.connect(voiceGain);
    voiceGain.connect(this.masterGain);

    const disconnect = () => {
      source.disconnect();
      voiceGain.disconnect();
    };

    source.addEventListener('ended', disconnect, { once: true });

    try {
      source.start();
    } catch {
      disconnect();
      return null;
    }

    return source;
  }
}

export const poolAudio = new PoolAudio();
