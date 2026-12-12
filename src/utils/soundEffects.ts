const SOUND_PREF_KEY = 'durus_akhlaq_module_sound_enabled';

// Warm ascending pentatonic scale (C5, D5, E5, G5, A5) for modules 1..5
const MODULE_FREQUENCIES = [523.25, 587.33, 659.25, 783.99, 880.0];

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
    sharedAudioCtx = new AudioCtx();
  }
  return sharedAudioCtx;
}

export function isModuleAudioEnabled(): boolean {
  try {
    const raw = window.localStorage.getItem(SOUND_PREF_KEY);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

export function setModuleAudioEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(SOUND_PREF_KEY, String(enabled));
  } catch {
    // Ignore storage errors in private browsing
  }
}

export async function unlockAudioEffects(): Promise<boolean> {
  const ctx = getAudioContext();
  if (!ctx) return false;
  try {
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    return ctx.state === 'running';
  } catch {
    return false;
  }
}

function playWarmChime(freq: number, durationSec: number, gainPeak: number): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {
      // Autoplay blocked prior to user gesture; ignore silently
    });
  }
  if (ctx.state !== 'running') return;

  const now = ctx.currentTime;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2200, now);

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
  masterGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  // Fundamental sine wave
  const osc1 = ctx.createOscillator();
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(freq, now);

  // Soft harmonic triangle overtone
  const osc2 = ctx.createOscillator();
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(freq * 2, now);

  const overtoneGain = ctx.createGain();
  overtoneGain.gain.setValueAtTime(0.22, now);
  overtoneGain.gain.exponentialRampToValueAtTime(0.01, now + durationSec * 0.65);

  osc1.connect(filter);
  osc2.connect(overtoneGain);
  overtoneGain.connect(filter);
  filter.connect(masterGain);
  masterGain.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + durationSec + 0.02);
  osc2.stop(now + durationSec + 0.02);
}

function playFirecrackerSparkle(): void {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;

  const now = ctx.currentTime;
  const sampleCount = Math.floor(ctx.sampleRate * 0.085);
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i += 1) {
    const env = Math.pow(1 - i / sampleCount, 2.2);
    channel[i] = (Math.random() * 2 - 1) * env;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.setValueAtTime(2400, now);
  bandpass.Q.setValueAtTime(1.4, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.055, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

  noise.connect(bandpass);
  bandpass.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.09);
}

export function playModuleStepChime(stepIndex: number): void {
  if (!isModuleAudioEnabled()) return;
  const freq =
    MODULE_FREQUENCIES[Math.max(0, Math.min(stepIndex, MODULE_FREQUENCIES.length - 1))];
  playFirecrackerSparkle();
  playWarmChime(freq, 0.24, 0.075);
}

export function playModuleSelectSound(stepIndex: number): void {
  if (!isModuleAudioEnabled()) return;
  const freq =
    MODULE_FREQUENCIES[Math.max(0, Math.min(stepIndex, MODULE_FREQUENCIES.length - 1))];
  // Unlock synchronously on user click, then play gentle tactile note
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    void ctx.resume().then(() => {
      playWarmChime(freq, 0.16, 0.06);
    });
    return;
  }
  playWarmChime(freq, 0.16, 0.06);
}
